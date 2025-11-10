import { type Recommendation } from "@shared/schema";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ExternalLink, MapPin, IndianRupee, Calendar, Award, CheckCircle2, XCircle, Gift } from "lucide-react";

interface CollegeDetailSheetProps {
  recommendation: Recommendation;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CollegeDetailSheet({ recommendation, open, onOpenChange }: CollegeDetailSheetProps) {
  const { college, matchPercentage, matchReasons, eligibilityStatus } = recommendation;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-2xl overflow-y-auto" data-testid="sheet-college-details">
        <SheetHeader className="space-y-4 pb-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Award className="w-8 h-8 text-primary" />
            </div>
            
            <div className="flex-1 min-w-0">
              <SheetTitle className="text-2xl mb-2">{college.name}</SheetTitle>
              <div className="flex items-center gap-2 text-muted-foreground mb-2">
                <MapPin className="w-4 h-4" />
                <span>{college.city}, {college.state}</span>
              </div>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="outline">{college.type}</Badge>
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  {matchPercentage}% Match
                </Badge>
              </div>
            </div>
          </div>
          
          <Button
            className="w-full"
            onClick={() => window.open(college.website, "_blank")}
            data-testid="button-visit-website"
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Visit Official Website
          </Button>
        </SheetHeader>

        <div className="space-y-6">
          {/* Match Reasons */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Why This College Matches</h3>
            <div className="space-y-2">
              {matchReasons.map((reason, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{reason}</span>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Eligibility Criteria */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Eligibility Criteria</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  {eligibilityStatus.meetsGradeRequirement ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                  <div>
                    <div className="font-medium text-sm">12th Grade Percentage</div>
                    <div className="text-xs text-muted-foreground">
                      Minimum required: {college.eligibility.minGrade12}%
                    </div>
                  </div>
                </div>
                <Badge variant={eligibilityStatus.meetsGradeRequirement ? "default" : "destructive"}>
                  {eligibilityStatus.meetsGradeRequirement ? "Met" : "Not Met"}
                </Badge>
              </div>

              {college.eligibility.acceptsEamcet && (
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    {eligibilityStatus.meetsTestScoreRequirement ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                    <div>
                      <div className="font-medium text-sm">EAMCET Score</div>
                      <div className="text-xs text-muted-foreground">
                        Minimum required: {college.eligibility.minEamcet}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {college.eligibility.acceptsJee && (
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div className="flex items-center gap-3">
                    {eligibilityStatus.meetsTestScoreRequirement ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-600" />
                    )}
                    <div>
                      <div className="font-medium text-sm">JEE Score</div>
                      <div className="text-xs text-muted-foreground">
                        Minimum required: {college.eligibility.minJee}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  {eligibilityStatus.withinBudget ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-600" />
                  )}
                  <div>
                    <div className="font-medium text-sm">Budget Compatibility</div>
                    <div className="text-xs text-muted-foreground">
                      Fees range: ₹{college.fees.min.toLocaleString()} - ₹{college.fees.max.toLocaleString()}
                    </div>
                  </div>
                </div>
                <Badge variant={eligibilityStatus.withinBudget ? "default" : "destructive"}>
                  {eligibilityStatus.withinBudget ? "Affordable" : "Over Budget"}
                </Badge>
              </div>
            </div>
          </div>

          <Separator />

          {/* Specializations */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Available Specializations</h3>
            <div className="flex flex-wrap gap-2">
              {college.specializations.map((spec) => (
                <Badge key={spec} variant="secondary">
                  {spec}
                </Badge>
              ))}
            </div>
          </div>

          <Separator />

          {/* Fee Structure */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Fee Structure</h3>
            <div className="p-4 rounded-lg bg-muted/50 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Minimum Annual Fee</span>
                <span className="font-semibold">₹{college.fees.min.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Maximum Annual Fee</span>
                <span className="font-semibold">₹{college.fees.max.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Admission Deadline */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Important Dates</h3>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/50">
              <Calendar className="w-5 h-5 text-primary" />
              <div>
                <div className="font-medium">Admission Deadline</div>
                <div className="text-sm text-muted-foreground">{college.admissionDeadline}</div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Scholarships */}
          {college.scholarships.length > 0 && (
            <>
              <div>
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <Gift className="w-5 h-5 text-primary" />
                  Scholarship Opportunities
                </h3>
                <div className="space-y-3">
                  {college.scholarships.map((scholarship, idx) => (
                    <div key={idx} className="p-4 rounded-lg border">
                      <div className="font-medium mb-1">{scholarship.name}</div>
                      <div className="text-sm text-muted-foreground mb-2">
                        {scholarship.description}
                      </div>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        {scholarship.amount}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
              <Separator />
            </>
          )}

          {/* Application Requirements */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Application Requirements</h3>
            <div className="space-y-2">
              {college.applicationRequirements.map((req, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{req}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div>
            <h3 className="text-lg font-semibold mb-3">Key Highlights</h3>
            <div className="space-y-2">
              {college.highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <Award className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-sm">{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
