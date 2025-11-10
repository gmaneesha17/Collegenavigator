import { type StudentProfile, type College, type Recommendation } from "@shared/schema";

export class RecommendationEngine {
  calculateMatchScore(student: StudentProfile, college: College): number {
    let score = 0;
    const weights = {
      gradeMatch: 30,
      testScoreMatch: 25,
      budgetMatch: 20,
      specializationMatch: 15,
      locationMatch: 10,
    };

    // Grade match
    if (student.grade12Percentage >= college.eligibility.minGrade12) {
      const excess = student.grade12Percentage - college.eligibility.minGrade12;
      score += Math.min(weights.gradeMatch, weights.gradeMatch * (1 + excess / 100));
    } else {
      const deficit = college.eligibility.minGrade12 - student.grade12Percentage;
      score += Math.max(0, weights.gradeMatch * (1 - deficit / 20));
    }

    // Test score match
    let testScoreMet = false;
    if (college.eligibility.acceptsEamcet && student.eamcetScore && college.eligibility.minEamcet) {
      if (student.eamcetScore >= college.eligibility.minEamcet) {
        const excess = (student.eamcetScore - college.eligibility.minEamcet) / college.eligibility.minEamcet;
        score += Math.min(weights.testScoreMatch, weights.testScoreMatch * (1 + excess));
        testScoreMet = true;
      } else {
        const deficit = (college.eligibility.minEamcet - student.eamcetScore) / college.eligibility.minEamcet;
        score += Math.max(0, weights.testScoreMatch * (1 - deficit));
      }
    }
    
    if (college.eligibility.acceptsJee && student.jeeScore && college.eligibility.minJee) {
      if (student.jeeScore >= college.eligibility.minJee) {
        const excess = (student.jeeScore - college.eligibility.minJee) / college.eligibility.minJee;
        score += Math.min(weights.testScoreMatch, weights.testScoreMatch * (1 + excess));
        testScoreMet = true;
      } else if (!testScoreMet) {
        const deficit = (college.eligibility.minJee - student.jeeScore) / college.eligibility.minJee;
        score += Math.max(0, weights.testScoreMatch * (1 - deficit));
      }
    }
    
    if (!college.eligibility.acceptsEamcet && !college.eligibility.acceptsJee) {
      score += weights.testScoreMatch;
    }

    // Budget match
    const studentMaxBudget = student.budgetMax;
    const collegeFeeMin = college.fees.min;
    
    if (collegeFeeMin <= studentMaxBudget) {
      if (collegeFeeMin <= student.budgetMin) {
        score += weights.budgetMatch;
      } else {
        const budgetUtilization = collegeFeeMin / studentMaxBudget;
        score += weights.budgetMatch * (1 - budgetUtilization * 0.3);
      }
    } else {
      const excess = (collegeFeeMin - studentMaxBudget) / studentMaxBudget;
      score += Math.max(0, weights.budgetMatch * (1 - excess));
    }

    // Specialization match
    const hasPreferredSpec = student.specializations.some(spec =>
      college.specializations.includes(spec)
    );
    if (hasPreferredSpec) {
      const matchRatio = student.specializations.filter(spec =>
        college.specializations.includes(spec)
      ).length / student.specializations.length;
      score += weights.specializationMatch * matchRatio;
    }

    // Location/State match
    if (college.state === student.preferredState) {
      score += weights.locationMatch;
    }

    return Math.min(100, Math.round(score));
  }

  generateMatchReasons(student: StudentProfile, college: College, matchPercentage: number): string[] {
    const reasons: string[] = [];

    // Academic performance
    if (student.grade12Percentage >= college.eligibility.minGrade12 + 10) {
      reasons.push(`Your ${student.grade12Percentage}% grade exceeds the minimum requirement by a significant margin`);
    } else if (student.grade12Percentage >= college.eligibility.minGrade12) {
      reasons.push(`Your academic performance meets the eligibility criteria`);
    }

    // Test scores
    if (college.eligibility.acceptsEamcet && student.eamcetScore && college.eligibility.minEamcet) {
      if (student.eamcetScore >= college.eligibility.minEamcet) {
        reasons.push(`Your EAMCET score of ${student.eamcetScore} meets the requirement`);
      }
    }
    
    if (college.eligibility.acceptsJee && student.jeeScore && college.eligibility.minJee) {
      if (student.jeeScore >= college.eligibility.minJee) {
        reasons.push(`Your JEE score of ${student.jeeScore} qualifies you for admission`);
      }
    }

    // Budget compatibility
    if (college.fees.min <= student.budgetMax) {
      if (college.fees.min <= student.budgetMin) {
        reasons.push(`Fees are comfortably within your budget range`);
      } else {
        reasons.push(`Fees align with your budget expectations`);
      }
    }

    // Specializations
    const matchingSpecs = student.specializations.filter(spec =>
      college.specializations.includes(spec)
    );
    if (matchingSpecs.length > 0) {
      if (matchingSpecs.length === 1) {
        reasons.push(`Offers your preferred specialization: ${matchingSpecs[0]}`);
      } else {
        reasons.push(`Offers ${matchingSpecs.length} of your preferred specializations`);
      }
    }

    // Location
    if (college.state === student.preferredState) {
      reasons.push(`Located in your preferred state: ${student.preferredState}`);
    }

    // College type benefits
    if (college.type === "IIT" && matchPercentage >= 70) {
      reasons.push("Premier IIT with excellent placement record and reputation");
    } else if (college.type === "NIT" && matchPercentage >= 70) {
      reasons.push("Top-tier NIT with strong academic programs");
    } else if (college.type === "IIIT" && matchingSpecs.some(s => s.includes("Computer") || s.includes("Information"))) {
      reasons.push("Specialized IT institute perfect for your field of interest");
    }

    // Scholarships
    if (college.scholarships.length > 0) {
      reasons.push(`${college.scholarships.length} scholarship opportunities available`);
    }

    return reasons.slice(0, 5); // Return top 5 reasons
  }

  getEligibilityStatus(student: StudentProfile, college: College) {
    const meetsGradeRequirement = student.grade12Percentage >= college.eligibility.minGrade12;
    
    let meetsTestScoreRequirement = true;
    if (college.eligibility.acceptsEamcet && student.eamcetScore && college.eligibility.minEamcet) {
      meetsTestScoreRequirement = student.eamcetScore >= college.eligibility.minEamcet;
    } else if (college.eligibility.acceptsJee && student.jeeScore && college.eligibility.minJee) {
      meetsTestScoreRequirement = student.jeeScore >= college.eligibility.minJee;
    } else if (!college.eligibility.acceptsEamcet && !college.eligibility.acceptsJee) {
      meetsTestScoreRequirement = true;
    } else if (college.eligibility.acceptsEamcet || college.eligibility.acceptsJee) {
      meetsTestScoreRequirement = !!(
        (college.eligibility.acceptsEamcet && student.eamcetScore) ||
        (college.eligibility.acceptsJee && student.jeeScore)
      );
    }

    const withinBudget = college.fees.min <= student.budgetMax;
    
    const hasPreferredSpecialization = student.specializations.some(spec =>
      college.specializations.includes(spec)
    );

    return {
      meetsGradeRequirement,
      meetsTestScoreRequirement,
      withinBudget,
      hasPreferredSpecialization,
    };
  }

  generateRecommendations(student: StudentProfile, colleges: College[]): Recommendation[] {
    const recommendations: Recommendation[] = [];

    for (const college of colleges) {
      const matchPercentage = this.calculateMatchScore(student, college);
      
      // Only include colleges with at least 40% match
      if (matchPercentage >= 40) {
        const matchReasons = this.generateMatchReasons(student, college, matchPercentage);
        const eligibilityStatus = this.getEligibilityStatus(student, college);

        recommendations.push({
          college,
          matchPercentage,
          matchReasons,
          eligibilityStatus,
        });
      }
    }

    // Sort by match percentage (highest first)
    recommendations.sort((a, b) => b.matchPercentage - a.matchPercentage);

    return recommendations;
  }
}
