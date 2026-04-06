import { LayoutDashboard, Map, CheckSquare, BarChart2, MessageSquare, Settings, LogOut, Crown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "motion/react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  plan: 'Basic' | 'Pro' | 'Premium';
  onSignOut: () => void;
}

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "roadmap", label: "Roadmap", icon: Map },
  { id: "tasks", label: "Tasks", icon: CheckSquare },
  { id: "progress", label: "Progress", icon: BarChart2 },
  { id: "coach", label: "AI Coach", icon: MessageSquare },
  { id: "settings", label: "Settings", icon: Settings },
];

export function Sidebar({ activeTab, setActiveTab, plan, onSignOut }: SidebarProps) {
  return (
    <div className="w-64 h-screen bg-zinc-950 border-r border-zinc-800 flex flex-col p-4">
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <Map className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold text-white tracking-tight">PathWise AI</span>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group",
              activeTab === item.id
                ? "bg-indigo-600/10 text-indigo-400"
                : "text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200"
            )}
          >
            <item.icon className={cn(
              "w-5 h-5",
              activeTab === item.id ? "text-indigo-400" : "text-zinc-500 group-hover:text-zinc-300"
            )} />
            <span className="font-medium">{item.label}</span>
            {activeTab === item.id && (
              <motion.div
                layoutId="activeTab"
                className="ml-auto w-1 h-4 bg-indigo-500 rounded-full"
              />
            )}
          </button>
        ))}
      </nav>

      <div className="mt-auto space-y-4">
        <div className="p-4 bg-zinc-900 rounded-xl border border-zinc-800">
          <div className="flex items-center gap-2 mb-2">
            <Crown className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">Current Plan</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-white">{plan}</span>
            {plan === 'Basic' && (
              <Button variant="link" className="h-auto p-0 text-xs text-indigo-400 hover:text-indigo-300">
                Upgrade
              </Button>
            )}
          </div>
        </div>

        <Button 
          variant="ghost" 
          onClick={onSignOut}
          className="w-full justify-start text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900"
        >
          <LogOut className="w-5 h-5 mr-3" />
          Sign Out
        </Button>
      </div>
    </div>
  );
}
