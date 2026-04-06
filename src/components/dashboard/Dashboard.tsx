import { motion } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Roadmap, RoadmapPhase, RoadmapTask } from "@/src/types";
import { CheckCircle2, Circle, Clock, ArrowRight, TrendingUp, Target, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";

interface DashboardProps {
  roadmap: Roadmap;
  onTaskComplete: (taskId: string) => void;
}

const data = [
  { name: "Mon", progress: 20 },
  { name: "Tue", progress: 35 },
  { name: "Wed", progress: 30 },
  { name: "Thu", progress: 55 },
  { name: "Fri", progress: 70 },
  { name: "Sat", progress: 85 },
  { name: "Sun", progress: 90 },
];

export function Dashboard({ roadmap, onTaskComplete }: DashboardProps) {
  const currentPhase = roadmap.phases.find(p => p.id === roadmap.currentPhaseId) || roadmap.phases[0];
  const currentTask = currentPhase.tasks.find(t => t.id === roadmap.currentTaskId) || currentPhase.tasks[0];

  const overallProgress = Math.round(
    (roadmap.phases.reduce((acc, p) => acc + p.progress, 0) / roadmap.phases.length)
  );

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-zinc-900 border-zinc-800 text-white overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Current Phase</CardTitle>
            <Target className="w-4 h-4 text-indigo-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">{currentPhase.title}</div>
            <Progress value={currentPhase.progress} className="h-2 bg-zinc-800" />
            <p className="text-xs text-zinc-500 mt-2">{currentPhase.progress}% completed</p>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800 text-white overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Tasks Completed</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              {roadmap.phases.reduce((acc, p) => acc + p.tasks.filter(t => t.completed).length, 0)}
            </div>
            <p className="text-xs text-zinc-500">Across all phases</p>
          </CardContent>
        </Card>

        <Card className="bg-zinc-900 border-zinc-800 text-white overflow-hidden relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Current Streak</CardTitle>
            <TrendingUp className="w-4 h-4 text-amber-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">12 Days</div>
            <p className="text-xs text-zinc-500">Keep it up!</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="bg-zinc-900 border-zinc-800 text-white border-l-4 border-l-indigo-500 shadow-xl shadow-indigo-500/5">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Badge variant="outline" className="bg-indigo-500/10 text-indigo-400 border-indigo-500/20 mb-2">
                    Next Step
                  </Badge>
                  <CardTitle className="text-2xl font-bold">Current Task</CardTitle>
                </div>
                <Award className="w-8 h-8 text-indigo-500 opacity-50" />
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-4 p-4 bg-zinc-800/50 rounded-xl border border-zinc-700/50">
                <div className="mt-1">
                  <Circle className="w-6 h-6 text-indigo-500" />
                </div>
                <div className="flex-1 space-y-2">
                  <h3 className="text-xl font-bold text-white">{currentTask.title}</h3>
                  <p className="text-zinc-400">{currentTask.description}</p>
                  <div className="flex items-center gap-4 pt-2">
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-medium bg-zinc-800 px-2.5 py-1 rounded-full">
                      <Clock className="w-3.5 h-3.5" />
                      {currentTask.timeEstimate}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-medium bg-zinc-800 px-2.5 py-1 rounded-full">
                      <TrendingUp className="w-3.5 h-3.5" />
                      {currentTask.difficulty}
                    </div>
                  </div>
                </div>
              </div>
              <Button 
                onClick={() => onTaskComplete(currentTask.id)}
                className="w-full h-12 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-all duration-200 group"
              >
                Mark as Completed
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-zinc-900 border-zinc-800 text-white">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Weekly Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      stroke="#71717a" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                    />
                    <YAxis 
                      stroke="#71717a" 
                      fontSize={12} 
                      tickLine={false} 
                      axisLine={false} 
                      tickFormatter={(value) => `${value}%`}
                    />
                    <Tooltip 
                      contentStyle={{ backgroundColor: "#18181b", border: "1px solid #27272a", borderRadius: "8px" }}
                      itemStyle={{ color: "#6366f1" }}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="progress" 
                      stroke="#6366f1" 
                      strokeWidth={3}
                      fillOpacity={1} 
                      fill="url(#colorProgress)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-8">
          <Card className="bg-zinc-900 border-zinc-800 text-white">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Roadmap Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {roadmap.phases.map((phase, idx) => (
                <div key={phase.id} className="relative pl-8 pb-6 last:pb-0 border-l border-zinc-800 last:border-0">
                  <div className={`absolute left-[-9px] top-0 w-4 h-4 rounded-full border-2 border-zinc-950 ${
                    phase.status === 'completed' ? 'bg-emerald-500' : 
                    phase.status === 'in-progress' ? 'bg-indigo-500' : 'bg-zinc-800'
                  }`} />
                  <div className="space-y-1">
                    <h4 className={`text-sm font-bold ${
                      phase.status === 'completed' ? 'text-zinc-400 line-through' : 'text-white'
                    }`}>
                      {phase.title}
                    </h4>
                    <p className="text-xs text-zinc-500">{phase.tasks.length} Tasks</p>
                    {phase.status === 'in-progress' && (
                      <div className="pt-2">
                        <Progress value={phase.progress} className="h-1 bg-zinc-800" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-indigo-600 border-indigo-500 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
            <CardHeader>
              <CardTitle className="text-lg font-bold">Need help?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-indigo-100 text-sm">
                Book a 1:1 session with an expert to accelerate your career growth.
              </p>
              <Button variant="secondary" className="w-full bg-white text-indigo-600 hover:bg-indigo-50 font-bold">
                Book Consultation
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
