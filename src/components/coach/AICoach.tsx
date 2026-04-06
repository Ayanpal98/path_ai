import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageSquare, Send, Sparkles, User, Bot, ArrowRight, Loader2 } from "lucide-react";
import { UserProfile, Roadmap, RoadmapTask } from "@/src/types";
import { getCoachAdvice } from "@/src/lib/gemini";
import { Badge } from "@/components/ui/badge";
import ReactMarkdown from "react-markdown";

interface AICoachProps {
  roadmap: Roadmap;
  currentTask: RoadmapTask;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export function AICoach({ roadmap, currentTask }: AICoachProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: `Hello! I'm your AI Career Coach. You're currently working on **${currentTask.title}**. How can I help you accelerate your progress today?`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const advice = await getCoachAdvice(roadmap, currentTask, input);
      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: advice,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (error) {
      console.error("Error getting coach advice:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 h-[calc(100vh-64px)] flex flex-col max-w-4xl mx-auto">
      <Card className="flex-1 bg-zinc-900 border-zinc-800 text-white flex flex-col overflow-hidden shadow-2xl shadow-indigo-500/5">
        <CardHeader className="border-b border-zinc-800 flex flex-row items-center justify-between p-6 bg-zinc-950/50">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div className="space-y-0.5">
              <CardTitle className="text-lg font-bold">AI Career Coach</CardTitle>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span className="text-xs text-zinc-500 font-medium uppercase tracking-wider">Online & Ready</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="bg-indigo-500/10 text-indigo-400 border-indigo-500/20">
              <Sparkles className="w-3 h-3 mr-1" />
              Pro Feature
            </Badge>
          </div>
        </CardHeader>

        <ScrollArea className="flex-1 p-6" ref={scrollRef}>
          <div className="space-y-6">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <Avatar className={`w-8 h-8 border ${msg.role === "user" ? "border-indigo-500/50" : "border-zinc-800"}`}>
                  {msg.role === "assistant" ? (
                    <AvatarImage src="https://api.dicebear.com/7.x/bottts/svg?seed=coach" />
                  ) : (
                    <AvatarImage src="https://github.com/shadcn.png" />
                  )}
                  <AvatarFallback>{msg.role === "assistant" ? "AI" : "ME"}</AvatarFallback>
                </Avatar>
                <div className={`max-w-[80%] space-y-1 ${msg.role === "user" ? "items-end" : ""}`}>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === "user" 
                      ? "bg-indigo-600 text-white rounded-tr-none shadow-lg shadow-indigo-500/20" 
                      : "bg-zinc-800 text-zinc-200 rounded-tl-none border border-zinc-700/50"
                  }`}>
                    <div className="markdown-body prose prose-invert prose-sm max-w-none">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  </div>
                  <span className="text-[10px] text-zinc-600 font-medium uppercase tracking-widest px-1">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </motion.div>
            ))}
            {isLoading && (
              <div className="flex gap-4">
                <Avatar className="w-8 h-8 border border-zinc-800">
                  <AvatarImage src="https://api.dicebear.com/7.x/bottts/svg?seed=coach" />
                </Avatar>
                <div className="bg-zinc-800 p-4 rounded-2xl rounded-tl-none border border-zinc-700/50 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />
                  <span className="text-sm text-zinc-400 italic">Thinking...</span>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        <div className="p-6 bg-zinc-950/50 border-t border-zinc-800">
          <div className="relative flex items-center gap-3">
            <Input 
              placeholder="Ask anything about your career..." 
              className="flex-1 h-12 bg-zinc-900 border-zinc-800 text-white focus-visible:ring-indigo-500 pr-12"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <Button 
              size="icon" 
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="absolute right-1.5 w-9 h-9 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition-all"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {["Next step?", "Skill gap analysis", "Interview tips", "Salary negotiation"].map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setInput(suggestion)}
                className="whitespace-nowrap px-3 py-1.5 rounded-full bg-zinc-900 border border-zinc-800 text-xs text-zinc-400 hover:text-zinc-200 hover:border-zinc-700 transition-all"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}
