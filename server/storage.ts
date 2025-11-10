import { type College, type StudentProfile, type Recommendation, type User, type UpsertUser } from "@shared/schema";
import { COLLEGES_DATABASE } from "./colleges-data";
import { RecommendationEngine } from "./recommendation-engine";

export interface IStorage {
  // College operations
  getAllColleges(): Promise<College[]>;
  getCollegeById(id: string): Promise<College | undefined>;
  getCollegesByState(state: string): Promise<College[]>;
  getRecommendations(profile: StudentProfile): Promise<Recommendation[]>;
  
  // User operations (for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
}

export class MemStorage implements IStorage {
  private colleges: Map<string, College>;
  private users: Map<string, User>;
  private recommendationEngine: RecommendationEngine;

  constructor() {
    this.colleges = new Map();
    this.users = new Map();
    this.recommendationEngine = new RecommendationEngine();
    
    // Load colleges into memory
    COLLEGES_DATABASE.forEach(college => {
      this.colleges.set(college.id, college);
    });
  }

  async getAllColleges(): Promise<College[]> {
    return Array.from(this.colleges.values());
  }

  async getCollegeById(id: string): Promise<College | undefined> {
    return this.colleges.get(id);
  }

  async getCollegesByState(state: string): Promise<College[]> {
    return Array.from(this.colleges.values()).filter(
      college => college.state === state
    );
  }

  async getRecommendations(profile: StudentProfile): Promise<Recommendation[]> {
    const allColleges = await this.getAllColleges();
    return this.recommendationEngine.generateRecommendations(profile, allColleges);
  }

  // User operations
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const now = new Date();
    const existingUser = this.users.get(userData.id || '');
    
    const user: User = {
      id: userData.id || crypto.randomUUID(),
      email: userData.email || null,
      firstName: userData.firstName || null,
      lastName: userData.lastName || null,
      profileImageUrl: userData.profileImageUrl || null,
      createdAt: existingUser?.createdAt || now,
      updatedAt: now,
    };
    
    this.users.set(user.id, user);
    return user;
  }
}

export const storage = new MemStorage();
