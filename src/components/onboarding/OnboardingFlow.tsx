import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserProfile, UserLevel, Timeline } from "@/src/types";
import { ChevronRight, ChevronLeft, Target, GraduationCap, Clock, Calendar, Wallet, Sparkles } from "lucide-react";

interface OnboardingFlowProps {
  onComplete: (profile: Partial<UserProfile>) => void;
}

const steps = [
  { id: "goal", title: "Career Goal", icon: Target, description: "What's your dream career?" },
  { id: "level", title: "Experience Level", icon: Sparkles, description: "Where are you starting from?" },
  { id: "skills", title: "Existing Skills", icon: Sparkles, description: "What can you already do?" },
  { id: "education", title: "Education", icon: GraduationCap, description: "Your academic background" },
  { id: "availability", title: "Daily Availability", icon: Clock, description: "How much time can you commit?" },
  { id: "timeline", title: "Timeline", icon: Calendar, description: "When do you want to reach your goal?" },
  { id: "constraints", title: "Constraints", icon: Wallet, description: "Any financial or time limitations?" },
];

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    goal: "",
    level: "Beginner",
    skills: [],
    education: "",
    dailyAvailability: "",
    timeline: "6 months",
    constraints: "",
  });

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(formData);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateField = (field: keyof UserProfile, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const step = steps[currentStep];

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-6">
      <div className="max-w-xl w-full">
        <div className="mb-12 flex justify-between items-center">
          {steps.map((_, idx) => (
            <div 
              key={idx} 
              className={`h-1.5 flex-1 mx-1 rounded-full transition-all duration-500 ${
                idx <= currentStep ? "bg-indigo-500" : "bg-zinc-800"
              }`} 
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-3 text-indigo-400 mb-4">
                <step.icon className="w-6 h-6" />
                <span className="text-sm font-bold uppercase tracking-widest">Step {currentStep + 1} of {steps.length}</span>
              </div>
              <h2 className="text-4xl font-bold text-white tracking-tight">{step.title}</h2>
              <p className="text-zinc-400 text-lg">{step.description}</p>
            </div>

            <div className="space-y-4">
              {step.id === "goal" && (
                <Input 
                  placeholder="e.g. Senior Full Stack Developer" 
                  className="h-14 text-lg bg-zinc-900 border-zinc-800 text-white focus-visible:ring-indigo-500"
                  value={formData.goal}
                  onChange={(e) => updateField("goal", e.target.value)}
                />
              )}

              {step.id === "level" && (
                <div className="grid grid-cols-1 gap-3">
                  {["Beginner", "Intermediate", "Advanced"].map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => updateField("level", lvl as UserLevel)}
                      className={`h-16 px-6 rounded-xl border flex items-center justify-between transition-all duration-200 ${
                        formData.level === lvl 
                          ? "bg-indigo-600/10 border-indigo-500 text-white" 
                          : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                      }`}
                    >
                      <span className="font-semibold">{lvl}</span>
                      {formData.level === lvl && <Sparkles className="w-5 h-5 text-indigo-400" />}
                    </button>
                  ))}
                </div>
              )}

              {step.id === "skills" && (
                <Input 
                  placeholder="e.g. React, Python, UI Design (comma separated)" 
                  className="h-14 text-lg bg-zinc-900 border-zinc-800 text-white focus-visible:ring-indigo-500"
                  value={formData.skills?.join(", ")}
                  onChange={(e) => updateField("skills", e.target.value.split(",").map(s => s.trim()))}
                />
              )}

              {step.id === "education" && (
                <Input 
                  placeholder="e.g. B.Tech in Computer Science" 
                  className="h-14 text-lg bg-zinc-900 border-zinc-800 text-white focus-visible:ring-indigo-500"
                  value={formData.education}
                  onChange={(e) => updateField("education", e.target.value)}
                />
              )}

              {step.id === "availability" && (
                <Input 
                  placeholder="e.g. 4 hours per day" 
                  className="h-14 text-lg bg-zinc-900 border-zinc-800 text-white focus-visible:ring-indigo-500"
                  value={formData.dailyAvailability}
                  onChange={(e) => updateField("dailyAvailability", e.target.value)}
                />
              )}

              {step.id === "timeline" && (
                <Select value={formData.timeline} onValueChange={(v) => updateField("timeline", v as Timeline)}>
                  <SelectTrigger className="h-14 text-lg bg-zinc-900 border-zinc-800 text-white focus:ring-indigo-500">
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent className="bg-zinc-900 border-zinc-800 text-white">
                    <SelectItem value="3 months">3 Months</SelectItem>
                    <SelectItem value="6 months">6 Months</SelectItem>
                    <SelectItem value="1 year">1 Year</SelectItem>
                  </SelectContent>
                </Select>
              )}

              {step.id === "constraints" && (
                <Input 
                  placeholder="e.g. Limited budget for courses, full-time job" 
                  className="h-14 text-lg bg-zinc-900 border-zinc-800 text-white focus-visible:ring-indigo-500"
                  value={formData.constraints}
                  onChange={(e) => updateField("constraints", e.target.value)}
                />
              )}
            </div>

            <div className="flex items-center gap-4 pt-8">
              {currentStep > 0 && (
                <Button 
                  variant="ghost" 
                  size="lg" 
                  onClick={handleBack}
                  className="h-14 px-8 text-zinc-400 hover:text-white hover:bg-zinc-900"
                >
                  <ChevronLeft className="w-5 h-5 mr-2" />
                  Back
                </Button>
              )}
              <Button 
                size="lg" 
                onClick={handleNext}
                className="h-14 flex-1 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-lg rounded-xl shadow-lg shadow-indigo-500/20"
              >
                {currentStep === steps.length - 1 ? "Generate Roadmap" : "Continue"}
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
