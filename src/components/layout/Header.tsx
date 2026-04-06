import { Bell, Search, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface HeaderProps {
  userName: string;
  progress: number;
}

export function Header({ userName, progress }: HeaderProps) {
  return (
    <header className="h-16 border-b border-zinc-800 bg-zinc-950/50 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-white">
          Welcome back, <span className="text-indigo-400">{userName}</span> 👋
        </h1>
        <div className="h-4 w-[1px] bg-zinc-800" />
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-zinc-500 uppercase tracking-wider">Overall Progress</span>
          <div className="w-32 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-indigo-500 transition-all duration-500" 
              style={{ width: `${progress}%` }} 
            />
          </div>
          <span className="text-xs font-bold text-zinc-300">{progress}%</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <Input 
            placeholder="Search tasks, skills..." 
            className="pl-9 bg-zinc-900 border-zinc-800 text-zinc-200 placeholder:text-zinc-600 focus-visible:ring-indigo-500"
          />
        </div>
        <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900">
          <Bell className="w-5 h-5" />
        </Button>
        <Avatar className="w-8 h-8 border border-zinc-800">
          <AvatarImage src="https://github.com/shadcn.png" />
          <AvatarFallback>PW</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
