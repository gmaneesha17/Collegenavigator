import { useEffect, useState, useMemo } from "react";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { type Recommendation, type StudentProfile, type College } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, ExternalLink, MapPin, IndianRupee, Calendar, Award, CheckCircle2, XCircle, BookOpen, Filter, GitCompare } from "lucide-react";
import { CollegeDetailSheet } from "@/components/college-detail-sheet";
import { CollegeComparison } from "@/components/college-comparison";

export default function Recommendations() {
  const [, setLocation] = useLocation();
  const [selectedCollegeId, setSelectedCollegeId] = useState<string | null>(null);
  const [profile, setProfile] = useState<StudentProfile | null>(null);
  const [selectedStates, setSelectedStates] = useState<string[]>([]);
  const [compareColleges, setCompareColleges] = useState<College[]>([]);
  const [showComparison, setShowComparison] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const profileData = params.get("profile");
    if (profileData) {
      try {
        setProfile(JSON.parse(profileData));
      } catch (e) {
        setLocation("/");
      }
    } else {
      setLocation("/");
    }
  }, [setLocation]);

  const { data: recommendations, isLoading, isError, error } = useQuery<Recommendation[]>({
    queryKey: ["/api/recommendations", profile],
    enabled: !!profile,
    queryFn: async () => {
      const response = await fetch("/api/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to fetch recommendations");
      }
      return response.json();
    },
  });

  const getMatchColor = (percentage: number) => {
    if (percentage >= 80) return "text-green-600 bg-green-50 border-green-200";
    if (percentage >= 60) return "text-yellow-600 bg-yellow-50 border-yellow-200";
    return "text-orange-600 bg-orange-50 border-orange-200";
  };

  const getMatchLabel = (percentage: number) => {
    if (percentage >= 80) return "Excellent Match";
    if (percentage >= 60) return "Good Match";
    return "Potential Match";
  };

  const filteredRecommendations = useMemo(() => {
    if (!recommendations) return [];
    if (selectedStates.length === 0) return recommendations;
    return recommendations.filter(rec => selectedStates.includes(rec.college.state));
  }, [recommendations, selectedStates]);

  const availableStates = useMemo(() => {
    if (!recommendations) return [];
    const states = new Set(recommendations.map(rec => rec.college.state));
    return Array.from(states).sort();
  }, [recommendations]);

  const toggleState = (state: string) => {
    setSelectedStates(prev =>
      prev.includes(state)
        ? prev.filter(s => s !== state)
        : [...prev, state]
    );
  };

  const toggleCompare = (college: College) => {
    setCompareColleges(prev => {
      const exists = prev.find(c => c.id === college.id);
      if (exists) {
        return prev.filter(c => c.id !== college.id);
      } else {
        if (prev.length >= 3) {
          return prev;
        }
        return [...prev, college];
      }
    });
  };

  const removeFromCompare = (collegeId: string) => {
    setCompareColleges(prev => prev.filter(c => c.id !== collegeId));
  };

  if (!profile) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => setLocation("/")}
              data-testid="button-back"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Profile
            </Button>
            
            <div className="flex items-center gap-4">
              {compareColleges.length > 0 && (
                <Button
                  variant="default"
                  onClick={() => setShowComparison(true)}
                  data-testid="button-open-comparison"
                >
                  <GitCompare className="w-4 h-4 mr-2" />
                  Compare ({compareColleges.length})
                </Button>
              )}
              <div className="text-sm text-muted-foreground">
                Found {filteredRecommendations.length} matching colleges
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">
            Your College Recommendations
          </h1>
          <p className="text-muted-foreground text-lg">
            Based on your profile: {profile.grade12Percentage}% in 12th grade
            {profile.eamcetScore && `, EAMCET: ${profile.eamcetScore}`}
            {profile.jeeScore && `, JEE: ${profile.jeeScore}`}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {!isLoading && recommendations && recommendations.length > 0 && (
            <aside className="lg:w-64 flex-shrink-0">
              <div className="lg:sticky lg:top-24 space-y-6">
                <Card>
                  <CardHeader className="pb-4">
                    <CardTitle className="text-base flex items-center gap-2">
                      <Filter className="w-4 h-4" />
                      Filters
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="text-sm font-medium">Results</div>
                      <div className="text-2xl font-bold text-primary">
                        {filteredRecommendations.length}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        of {recommendations.length} total matches
                      </div>
                    </div>

                    <Separator />

                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="text-sm font-medium">Filter by State</div>
                        {selectedStates.length > 0 && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedStates([])}
                            className="h-auto p-0 text-xs"
                            data-testid="button-clear-filters"
                          >
                            Clear
                          </Button>
                        )}
                      </div>
                      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
                        {availableStates.map((state) => {
                          const count = recommendations.filter(r => r.college.state === state).length;
                          return (
                            <div key={state} className="flex items-center space-x-2">
                              <Checkbox
                                id={`state-${state}`}
                                checked={selectedStates.includes(state)}
                                onCheckedChange={() => toggleState(state)}
                                data-testid={`checkbox-state-${state}`}
                              />
                              <Label
                                htmlFor={`state-${state}`}
                                className="text-sm font-normal cursor-pointer flex-1 flex items-center justify-between"
                              >
                                <span>{state}</span>
                                <Badge variant="secondary" className="ml-2">
                                  {count}
                                </Badge>
                              </Label>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </aside>
          )}

          <div className="flex-1 min-w-0">
            {isError && (
              <Card className="p-12 text-center border-destructive/50">
                <div className="max-w-md mx-auto space-y-4">
                  <div className="w-16 h-16 rounded-full bg-destructive/10 mx-auto flex items-center justify-center">
                    <XCircle className="w-8 h-8 text-destructive" />
                  </div>
                  <h3 className="text-xl font-semibold">Error Loading Recommendations</h3>
                  <p className="text-muted-foreground">
                    {error instanceof Error ? error.message : "Something went wrong while fetching your recommendations. Please try again."}
                  </p>
                  <Button onClick={() => setLocation("/")} data-testid="button-retry">
                    Go Back and Try Again
                  </Button>
                </div>
              </Card>
            )}

            {isLoading && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[1, 2, 3, 4].map((i) => (
                  <Card key={i} className="p-6">
                    <div className="space-y-4">
                      <Skeleton className="h-12 w-12 rounded-full" />
                      <Skeleton className="h-6 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                      <div className="space-y-2">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-2/3" />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {!isLoading && recommendations && recommendations.length === 0 && (
              <Card className="p-12 text-center">
                <div className="max-w-md mx-auto space-y-4">
                  <div className="w-16 h-16 rounded-full bg-muted mx-auto flex items-center justify-center">
                    <BookOpen className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold">No Matches Found</h3>
                  <p className="text-muted-foreground">
                    We couldn't find colleges matching your exact criteria. Try adjusting your preferences or budget range.
                  </p>
                  <Button onClick={() => setLocation("/")} data-testid="button-adjust-profile">
                    Adjust Your Profile
                  </Button>
                </div>
              </Card>
            )}

            {!isLoading && recommendations && recommendations.length > 0 && filteredRecommendations.length === 0 && (
              <Card className="p-12 text-center">
                <div className="max-w-md mx-auto space-y-4">
                  <div className="w-16 h-16 rounded-full bg-muted mx-auto flex items-center justify-center">
                    <Filter className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold">No Results with Current Filters</h3>
                  <p className="text-muted-foreground">
                    Try adjusting your state filters to see more recommendations.
                  </p>
                  <Button
                    onClick={() => setSelectedStates([])}
                    data-testid="button-clear-filters-empty"
                  >
                    Clear Filters
                  </Button>
                </div>
              </Card>
            )}

            {!isLoading && filteredRecommendations.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredRecommendations.map((rec) => (
                  <Card
                    key={rec.college.id}
                    className="group relative overflow-hidden hover:shadow-card-hover transition-all duration-300 cursor-pointer hover-elevate active-elevate-2"
                    onClick={() => setSelectedCollegeId(rec.college.id)}
                    data-testid={`card-college-${rec.college.id}`}
                  >
                    <div className="absolute top-4 right-4 z-10">
                      <Badge
                        className={`${getMatchColor(rec.matchPercentage)} border font-semibold px-3 py-1`}
                        data-testid={`badge-match-${rec.college.id}`}
                      >
                        {rec.matchPercentage}% {getMatchLabel(rec.matchPercentage)}
                      </Badge>
                    </div>

                    <div className="p-6 space-y-4">
                      <div className="pr-24">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                            <Award className="w-6 h-6 text-primary" />
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-xl font-semibold leading-tight" data-testid={`text-college-name-${rec.college.id}`}>
                              {rec.college.name}
                            </h3>
                            <Badge variant="outline" className="mt-1">
                              {rec.college.type}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span>{rec.college.city}, {rec.college.state}</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {rec.college.highlights.slice(0, 3).map((highlight, idx) => (
                          <div key={idx} className="flex items-start gap-2 text-sm">
                            <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">{highlight}</span>
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <IndianRupee className="w-3.5 h-3.5" />
                            <span>Annual Fees</span>
                          </div>
                          <div className="font-semibold">
                            ₹{(rec.college.fees.min / 1000).toFixed(0)}k - ₹{(rec.college.fees.max / 1000).toFixed(0)}k
                          </div>
                        </div>
                        
                        <div className="space-y-1">
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>Deadline</span>
                          </div>
                          <div className="font-semibold">{rec.college.admissionDeadline}</div>
                        </div>
                      </div>

                      <div className="pt-4 border-t space-y-2">
                        <div className="text-xs font-medium text-muted-foreground mb-2">ELIGIBILITY STATUS</div>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="flex items-center gap-2 text-xs">
                            {rec.eligibilityStatus.meetsGradeRequirement ? (
                              <CheckCircle2 className="w-4 h-4 text-green-600" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-600" />
                            )}
                            <span>Grade Requirement</span>
                          </div>
                          
                          <div className="flex items-center gap-2 text-xs">
                            {rec.eligibilityStatus.withinBudget ? (
                              <CheckCircle2 className="w-4 h-4 text-green-600" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-600" />
                            )}
                            <span>Budget Match</span>
                          </div>
                          
                          <div className="flex items-center gap-2 text-xs">
                            {rec.eligibilityStatus.meetsTestScoreRequirement ? (
                              <CheckCircle2 className="w-4 h-4 text-green-600" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-600" />
                            )}
                            <span>Test Score</span>
                          </div>
                          
                          <div className="flex items-center gap-2 text-xs">
                            {rec.eligibilityStatus.hasPreferredSpecialization ? (
                              <CheckCircle2 className="w-4 h-4 text-green-600" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-600" />
                            )}
                            <span>Specialization</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 flex gap-3">
                        <Button
                          variant={compareColleges.find(c => c.id === rec.college.id) ? "default" : "outline"}
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleCompare(rec.college);
                          }}
                          disabled={compareColleges.length >= 3 && !compareColleges.find(c => c.id === rec.college.id)}
                          data-testid={`button-compare-${rec.college.id}`}
                        >
                          <GitCompare className="w-3 h-3 mr-1" />
                          {compareColleges.find(c => c.id === rec.college.id) ? "Selected" : "Compare"}
                        </Button>

                        <Button
                          className="flex-1"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCollegeId(rec.college.id);
                          }}
                          data-testid={`button-view-details-${rec.college.id}`}
                        >
                          View Details
                        </Button>
                        
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(rec.college.website, "_blank");
                          }}
                          data-testid={`button-website-${rec.college.id}`}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {selectedCollegeId && recommendations && (
        <CollegeDetailSheet
          recommendation={recommendations.find(r => r.college.id === selectedCollegeId)!}
          open={!!selectedCollegeId}
          onOpenChange={(open) => !open && setSelectedCollegeId(null)}
        />
      )}

      <CollegeComparison
        colleges={compareColleges}
        open={showComparison}
        onOpenChange={setShowComparison}
        onRemoveCollege={removeFromCompare}
      />
    </div>
  );
}
