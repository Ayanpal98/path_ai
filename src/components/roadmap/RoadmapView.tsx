import { Roadmap, RoadmapPhase, RoadmapTask } from "@/src/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Circle, Clock, TrendingUp, ChevronDown, ChevronUp, Lock } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

interface RoadmapViewProps {
  roadmap: Roadmap;
  onTaskToggle: (taskId: string) => void;
  plan: 'Basic' | 'Pro' | 'Premium';
}

export function RoadmapView({ roadmap, onTaskToggle, plan }: RoadmapViewProps) {
  const [expandedPhase, setExpandedPhase] = useState<string | null>(roadmap.currentPhaseId);

  return (
    <div className="p-8 space-y-8 max-w-5xl mx-auto">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-white tracking-tight">Your Career Roadmap</h2>
        <p className="text-zinc-400">Step-by-step guide to achieving your career goals.</p>
      </div>

      <div className="space-y-4">
        {roadmap.phases.map((phase, idx) => {
          const isLocked = plan === 'Basic' && idx > 1;
          const isExpanded = expandedPhase === phase.id;

          return (
            <Card 
              key={phase.id} 
              className={cn(
                "bg-zinc-900 border-zinc-800 text-white overflow-hidden transition-all duration-300",
                isLocked && "opacity-60 grayscale cursor-not-allowed"
              )}
            >
              <button
                onClick={() => !isLocked && setExpandedPhase(isExpanded ? null : phase.id)}
                className="w-full text-left"
                disabled={isLocked}
              >
                <CardHeader className="flex flex-row items-center justify-between p-6">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg",
                      phase.status === 'completed' ? "bg-emerald-500/10 text-emerald-500" :
                      phase.status === 'in-progress' ? "bg-indigo-500/10 text-indigo-500" : "bg-zinc-800 text-zinc-500"
                    )}>
                      {idx + 1}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-xl font-bold">{phase.title}</CardTitle>
                        {phase.status === 'completed' && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                        {isLocked && <Lock className="w-4 h-4 text-zinc-500" />}
                      </div>
                      <p className="text-sm text-zinc-500">{phase.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                      <div className="text-sm font-bold text-zinc-300">{phase.progress}%</div>
                      <div className="text-xs text-zinc-500 uppercase tracking-wider">Progress</div>
                    </div>
                    {isExpanded ? <ChevronUp className="w-5 h-5 text-zinc-500" /> : <ChevronDown className="w-5 h-5 text-zinc-500" />}
                  </div>
                </CardHeader>
              </button>

              <AnimatePresence>
                {isExpanded && !isLocked && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <CardContent className="px-6 pb-6 space-y-4">
                      <div className="h-[1px] bg-zinc-800 mb-6" />
                      <div className="grid grid-cols-1 gap-3">
                        {phase.tasks.map((task) => (
                          <div 
                            key={task.id}
                            className={cn(
                              "group flex items-start gap-4 p-4 rounded-xl border transition-all duration-200",
                              task.completed 
                                ? "bg-emerald-500/5 border-emerald-500/20" 
                                : "bg-zinc-800/50 border-zinc-700/50 hover:border-indigo-500/50"
                            )}
                          >
                            <button 
                              onClick={() => onTaskToggle(task.id)}
                              className="mt-1 flex-shrink-0"
                            >
                              {task.completed ? (
                                <CheckCircle2 className="w-6 h-6 text-emerald-500" />
                              ) : (
                                <Circle className="w-6 h-6 text-zinc-600 group-hover:text-indigo-500" />
                              )}
                            </button>
                            <div className="flex-1 space-y-1">
                              <div className="flex items-center justify-between">
                                <h4 className={cn(
                                  "font-bold transition-all",
                                  task.completed ? "text-zinc-500 line-through" : "text-white"
                                )}>
                                  {task.title}
                                </h4>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="text-[10px] uppercase tracking-tighter bg-zinc-900 border-zinc-800 text-zinc-500">
                                    {task.difficulty}
                                  </Badge>
                                  <Badge variant="outline" className="text-[10px] uppercase tracking-tighter bg-zinc-900 border-zinc-800 text-zinc-500">
                                    {task.timeEstimate}
                                  </Badge>
                                </div>
                              </div>
                              <p className="text-sm text-zinc-400">{task.description}</p>
                              <div className="flex items-center gap-2 pt-2">
                                <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Outcome:</span>
                                <span className="text-xs text-zinc-500 italic">{task.outcome}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </motion.div>
                )}
              </AnimatePresence>
            </Card>
          );
        })}
      </div>

      {plan === 'Basic' && (
        <Card className="bg-indigo-600 border-indigo-500 text-white p-8 text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.1),transparent)]" />
          <div className="space-y-2 relative z-10">
            <h3 className="text-2xl font-bold">Unlock Your Full Potential</h3>
            <p className="text-indigo-100 max-w-lg mx-auto">
              Upgrade to Pro or Premium to unlock all 5 phases of your roadmap, get personalized project suggestions, and resume guidance.
            </p>
          </div>
          <Button className="bg-white text-indigo-600 hover:bg-indigo-50 font-bold px-8 h-12 rounded-xl relative z-10">
            Upgrade Now
          </Button>
        </Card>
      )}
    </div>
  );
}
