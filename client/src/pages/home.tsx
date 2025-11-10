import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { studentProfileSchema, type StudentProfile } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, MapPin, IndianRupee, BookOpen, Sparkles, TrendingUp, Award, X, LogIn, LogOut, User as UserIcon } from "lucide-react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const INDIAN_STATES = [
  "Andhra Pradesh", "Telangana", "Karnataka", "Tamil Nadu", "Kerala",
  "Maharashtra", "Gujarat", "Rajasthan", "Delhi", "Uttar Pradesh",
  "West Bengal", "Bihar", "Madhya Pradesh", "Odisha", "Punjab",
  "Haryana", "Jharkhand", "Chhattisgarh", "Uttarakhand", "Himachal Pradesh",
  "Assam", "Goa", "Jammu and Kashmir", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Sikkim", "Tripura", "Arunachal Pradesh"
];

const SPECIALIZATIONS = [
  "Computer Science", "Information Technology", "Electronics & Communication",
  "Mechanical Engineering", "Civil Engineering", "Electrical Engineering",
  "Chemical Engineering", "Biotechnology", "Aerospace Engineering",
  "Data Science", "Artificial Intelligence", "Robotics"
];

export default function Home() {
  const [, setLocation] = useLocation();
  const [selectedSpecs, setSelectedSpecs] = useState<string[]>([]);
  const { user, isAuthenticated } = useAuth();
  
  const form = useForm<StudentProfile>({
    resolver: zodResolver(studentProfileSchema),
    defaultValues: {
      grade12Percentage: 0,
      eamcetScore: undefined,
      jeeScore: undefined,
      preferredState: "",
      budgetMin: 50000,
      budgetMax: 500000,
      specializations: [],
      extracurriculars: "",
    },
  });

  const onSubmit = (data: StudentProfile) => {
    const params = new URLSearchParams({
      profile: JSON.stringify(data),
    });
    setLocation(`/recommendations?${params.toString()}`);
  };

  const addSpecialization = (spec: string) => {
    if (!selectedSpecs.includes(spec)) {
      const newSpecs = [...selectedSpecs, spec];
      setSelectedSpecs(newSpecs);
      form.setValue("specializations", newSpecs);
    }
  };

  const removeSpecialization = (spec: string) => {
    const newSpecs = selectedSpecs.filter(s => s !== spec);
    setSelectedSpecs(newSpecs);
    form.setValue("specializations", newSpecs);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 via-background to-background">
      {/* Header with Auth */}
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-primary" />
              <span className="font-semibold text-lg">College Finder</span>
            </div>
            
            {isAuthenticated && user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.profileImageUrl || undefined} alt={user.firstName || "User"} />
                    <AvatarFallback>
                      <UserIcon className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <span className="text-sm font-medium hidden sm:inline">
                    {user.firstName || user.email}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.location.href = '/api/logout'}
                  data-testid="button-logout"
                >
                  <LogOut className="w-3 h-3 mr-1" />
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                variant="outline"
                size="sm"
                onClick={() => window.location.href = '/api/login'}
                data-testid="button-login"
              >
                <LogIn className="w-3 h-3 mr-1" />
                Sign In
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Intelligent College Matching</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
            Find Your Perfect College Match
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 max-w-3xl mx-auto">
            Get personalized college recommendations powered by intelligent analysis
          </p>
          
          <p className="text-base text-muted-foreground mb-8 max-w-2xl mx-auto">
            Analyzing 25+ top institutions across India based on your grades, test scores, and preferences
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <div className="text-sm font-medium">Smart Matching</div>
                <div className="text-xs text-muted-foreground">AI-powered analysis</div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Award className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <div className="text-sm font-medium">25+ Colleges</div>
                <div className="text-xs text-muted-foreground">Across all states</div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-primary" />
              </div>
              <div className="text-left">
                <div className="text-sm font-medium">Verified Data</div>
                <div className="text-xs text-muted-foreground">Updated information</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="px-4 pb-24">
        <div className="max-w-3xl mx-auto">
          <Card className="border-2 shadow-card">
            <CardHeader className="space-y-2 pb-6">
              <CardTitle className="text-2xl">Your Academic Profile</CardTitle>
              <CardDescription className="text-base">
                Tell us about your academic achievements and preferences to get personalized recommendations
              </CardDescription>
            </CardHeader>
            
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                  {/* Academic Performance */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <GraduationCap className="w-4 h-4 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold">Academic Performance</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pl-10">
                      <FormField
                        control={form.control}
                        name="grade12Percentage"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>12th Grade (%)</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                step="0.01"
                                placeholder="85.5"
                                data-testid="input-grade12"
                                {...field}
                                onChange={(e) => field.onChange(parseFloat(e.target.value))}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="eamcetScore"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>EAMCET Score (Optional)</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="120"
                                data-testid="input-eamcet"
                                {...field}
                                value={field.value || ""}
                                onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="jeeScore"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>JEE Score (Optional)</FormLabel>
                            <FormControl>
                              <Input
                                type="number"
                                placeholder="180"
                                data-testid="input-jee"
                                {...field}
                                value={field.value || ""}
                                onChange={(e) => field.onChange(e.target.value ? parseFloat(e.target.value) : undefined)}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  {/* Preferences */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <MapPin className="w-4 h-4 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold">Preferences</h3>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-10">
                      <FormField
                        control={form.control}
                        name="preferredState"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Preferred State</FormLabel>
                            <Select onValueChange={field.onChange} value={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-state">
                                  <SelectValue placeholder="Select a state" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent className="max-h-[300px]">
                                {INDIAN_STATES.map((state) => (
                                  <SelectItem key={state} value={state}>
                                    {state}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <div className="space-y-4">
                        <FormLabel>Budget Range (₹ per year)</FormLabel>
                        <div className="grid grid-cols-2 gap-4">
                          <FormField
                            control={form.control}
                            name="budgetMin"
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <div className="relative">
                                    <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input
                                      type="number"
                                      placeholder="Min"
                                      className="pl-9"
                                      data-testid="input-budget-min"
                                      {...field}
                                      onChange={(e) => field.onChange(parseFloat(e.target.value))}
                                    />
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                          
                          <FormField
                            control={form.control}
                            name="budgetMax"
                            render={({ field }) => (
                              <FormItem>
                                <FormControl>
                                  <div className="relative">
                                    <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                    <Input
                                      type="number"
                                      placeholder="Max"
                                      className="pl-9"
                                      data-testid="input-budget-max"
                                      {...field}
                                      onChange={(e) => field.onChange(parseFloat(e.target.value))}
                                    />
                                  </div>
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="space-y-4 pl-10">
                      <FormLabel>Specializations *</FormLabel>
                      <Select onValueChange={addSpecialization}>
                        <SelectTrigger data-testid="select-specialization">
                          <SelectValue placeholder="Add specializations" />
                        </SelectTrigger>
                        <SelectContent className="max-h-[300px]">
                          {SPECIALIZATIONS.map((spec) => (
                            <SelectItem key={spec} value={spec}>
                              {spec}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      
                      {selectedSpecs.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {selectedSpecs.map((spec) => (
                            <Badge
                              key={spec}
                              variant="secondary"
                              className="px-3 py-1.5 text-sm"
                              data-testid={`badge-spec-${spec}`}
                            >
                              {spec}
                              <button
                                type="button"
                                onClick={() => removeSpecialization(spec)}
                                className="ml-2 hover:text-destructive"
                                data-testid={`button-remove-spec-${spec}`}
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </Badge>
                          ))}
                        </div>
                      )}
                      {form.formState.errors.specializations && (
                        <p className="text-sm text-destructive">{form.formState.errors.specializations.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Extracurriculars */}
                  <div className="space-y-6">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <BookOpen className="w-4 h-4 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold">Extracurricular Activities</h3>
                    </div>
                    
                    <div className="pl-10">
                      <FormField
                        control={form.control}
                        name="extracurriculars"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Activities & Achievements (Optional)</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Sports, cultural activities, competitions, awards, volunteer work..."
                                className="resize-none min-h-[100px]"
                                data-testid="input-extracurriculars"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                  </div>

                  <div className="pt-4">
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full text-base"
                      data-testid="button-get-recommendations"
                    >
                      <Sparkles className="w-5 h-5 mr-2" />
                      Get Personalized Recommendations
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
