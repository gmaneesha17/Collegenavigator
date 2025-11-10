import { type College, type StudentProfile, type Recommendation } from "@shared/schema";
import { COLLEGES_DATABASE } from "./colleges-data";
import { RecommendationEngine } from "./recommendation-engine";

export interface IStorage {
  getAllColleges(): Promise<College[]>;
  getCollegeById(id: string): Promise<College | undefined>;
  getCollegesByState(state: string): Promise<College[]>;
  getRecommendations(profile: StudentProfile): Promise<Recommendation[]>;
}

export class MemStorage implements IStorage {
  private colleges: Map<string, College>;
  private recommendationEngine: RecommendationEngine;

  constructor() {
    this.colleges = new Map();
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
}

export const storage = new MemStorage();
