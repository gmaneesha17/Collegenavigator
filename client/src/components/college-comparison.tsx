import { type College } from "@shared/schema";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ExternalLink, MapPin, IndianRupee, Calendar, Award, X, CheckCircle2, XCircle } from "lucide-react";

interface CollegeComparisonProps {
  colleges: College[];
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRemoveCollege: (collegeId: string) => void;
}

export function CollegeComparison({ colleges, open, onOpenChange, onRemoveCollege }: CollegeComparisonProps) {
  if (colleges.length === 0) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto" data-testid="dialog-comparison">
        <DialogHeader>
          <DialogTitle className="text-2xl">College Comparison</DialogTitle>
        </DialogHeader>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="p-4 text-left font-semibold bg-muted/50 sticky left-0 z-10">
                  Criteria
                </th>
                {colleges.map((college) => (
                  <th key={college.id} className="p-4 text-left min-w-[280px]">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <div className="font-semibold text-base leading-tight">{college.name}</div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {college.city}, {college.state}
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 flex-shrink-0"
                          onClick={() => onRemoveCollege(college.id)}
                          data-testid={`button-remove-comparison-${college.id}`}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                      <Badge variant="outline">{college.type}</Badge>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {/* Annual Fees */}
              <tr className="border-b">
                <td className="p-4 font-medium bg-muted/50 sticky left-0 z-10">
                  <div className="flex items-center gap-2">
                    <IndianRupee className="w-4 h-4" />
                    Annual Fees
                  </div>
                </td>
                {colleges.map((college) => (
                  <td key={college.id} className="p-4">
                    <div className="font-semibold">
                      ₹{college.fees.min.toLocaleString()} - ₹{college.fees.max.toLocaleString()}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Location */}
              <tr className="border-b bg-muted/20">
                <td className="p-4 font-medium bg-muted/50 sticky left-0 z-10">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Location
                  </div>
                </td>
                {colleges.map((college) => (
                  <td key={college.id} className="p-4">
                    {college.city}, {college.state}
                  </td>
                ))}
              </tr>

              {/* Admission Deadline */}
              <tr className="border-b">
                <td className="p-4 font-medium bg-muted/50 sticky left-0 z-10">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Admission Deadline
                  </div>
                </td>
                {colleges.map((college) => (
                  <td key={college.id} className="p-4">
                    {college.admissionDeadline}
                  </td>
                ))}
              </tr>

              {/* Eligibility - Grade */}
              <tr className="border-b bg-muted/20">
                <td className="p-4 font-medium bg-muted/50 sticky left-0 z-10">
                  Minimum 12th Grade %
                </td>
                {colleges.map((college) => (
                  <td key={college.id} className="p-4">
                    {college.eligibility.minGrade12}%
                  </td>
                ))}
              </tr>

              {/* Eligibility - EAMCET */}
              <tr className="border-b">
                <td className="p-4 font-medium bg-muted/50 sticky left-0 z-10">
                  EAMCET Accepted
                </td>
                {colleges.map((college) => (
                  <td key={college.id} className="p-4">
                    {college.eligibility.acceptsEamcet ? (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span>Yes {college.eligibility.minEamcet && `(Min: ${college.eligibility.minEamcet})`}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <XCircle className="w-4 h-4 text-red-600" />
                        <span>No</span>
                      </div>
                    )}
                  </td>
                ))}
              </tr>

              {/* Eligibility - JEE */}
              <tr className="border-b bg-muted/20">
                <td className="p-4 font-medium bg-muted/50 sticky left-0 z-10">
                  JEE Accepted
                </td>
                {colleges.map((college) => (
                  <td key={college.id} className="p-4">
                    {college.eligibility.acceptsJee ? (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        <span>Yes {college.eligibility.minJee && `(Min: ${college.eligibility.minJee})`}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <XCircle className="w-4 h-4 text-red-600" />
                        <span>No</span>
                      </div>
                    )}
                  </td>
                ))}
              </tr>

              {/* Specializations */}
              <tr className="border-b">
                <td className="p-4 font-medium bg-muted/50 sticky left-0 z-10">
                  Specializations
                </td>
                {colleges.map((college) => (
                  <td key={college.id} className="p-4">
                    <div className="flex flex-wrap gap-1">
                      {college.specializations.map((spec) => (
                        <Badge key={spec} variant="secondary" className="text-xs">
                          {spec}
                        </Badge>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Scholarships */}
              <tr className="border-b bg-muted/20">
                <td className="p-4 font-medium bg-muted/50 sticky left-0 z-10">
                  Scholarships
                </td>
                {colleges.map((college) => (
                  <td key={college.id} className="p-4">
                    <div className="space-y-2">
                      {college.scholarships.length > 0 ? (
                        college.scholarships.map((scholarship, idx) => (
                          <div key={idx} className="text-sm">
                            <div className="font-medium">{scholarship.name}</div>
                            <div className="text-xs text-muted-foreground">{scholarship.amount}</div>
                          </div>
                        ))
                      ) : (
                        <span className="text-muted-foreground text-sm">None listed</span>
                      )}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Highlights */}
              <tr className="border-b">
                <td className="p-4 font-medium bg-muted/50 sticky left-0 z-10">
                  Key Highlights
                </td>
                {colleges.map((college) => (
                  <td key={college.id} className="p-4">
                    <div className="space-y-1">
                      {college.highlights.slice(0, 4).map((highlight, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-sm">
                          <CheckCircle2 className="w-3 h-3 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Website */}
              <tr>
                <td className="p-4 font-medium bg-muted/50 sticky left-0 z-10">
                  Official Website
                </td>
                {colleges.map((college) => (
                  <td key={college.id} className="p-4">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(college.website, "_blank")}
                      data-testid={`button-website-comparison-${college.id}`}
                    >
                      <ExternalLink className="w-3 h-3 mr-2" />
                      Visit Website
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </DialogContent>
    </Dialog>
  );
}
