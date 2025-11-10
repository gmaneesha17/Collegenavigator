import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { studentProfileSchema } from "@shared/schema";
import { setupAuth, isAuthenticated } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware - only setup if SESSION_SECRET is available
  const hasAuthConfig = process.env.SESSION_SECRET && process.env.REPL_ID;
  if (hasAuthConfig) {
    await setupAuth(app);
  }

  // Auth user endpoint - returns user if authenticated, null otherwise
  app.get('/api/auth/user', async (req: any, res) => {
    // If auth is not configured, return null
    if (!hasAuthConfig) {
      return res.json(null);
    }

    // Check if user is authenticated
    if (!req.isAuthenticated() || !req.user?.claims?.sub) {
      return res.json(null);
    }

    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.json(null);
    }
  });
  // Get all colleges
  app.get("/api/colleges", async (_req, res) => {
    try {
      const colleges = await storage.getAllColleges();
      res.json(colleges);
    } catch (error) {
      console.error("Error fetching colleges:", error);
      res.status(500).json({ error: "Failed to fetch colleges" });
    }
  });

  // Get college by ID
  app.get("/api/colleges/:id", async (req, res) => {
    try {
      const college = await storage.getCollegeById(req.params.id);
      if (!college) {
        return res.status(404).json({ error: "College not found" });
      }
      res.json(college);
    } catch (error) {
      console.error("Error fetching college:", error);
      res.status(500).json({ error: "Failed to fetch college" });
    }
  });

  // Get colleges by state
  app.get("/api/colleges/state/:state", async (req, res) => {
    try {
      const colleges = await storage.getCollegesByState(req.params.state);
      res.json(colleges);
    } catch (error) {
      console.error("Error fetching colleges by state:", error);
      res.status(500).json({ error: "Failed to fetch colleges" });
    }
  });

  // Get personalized recommendations
  app.post("/api/recommendations", async (req, res) => {
    try {
      // Validate request body
      const validationResult = studentProfileSchema.safeParse(req.body);
      
      if (!validationResult.success) {
        return res.status(400).json({ 
          error: "Invalid profile data",
          details: validationResult.error.errors 
        });
      }

      const profile = validationResult.data;
      const recommendations = await storage.getRecommendations(profile);
      
      res.json(recommendations);
    } catch (error) {
      console.error("Error generating recommendations:", error);
      res.status(500).json({ error: "Failed to generate recommendations" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
