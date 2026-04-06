import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Clock, Calendar as CalendarIcon, CheckCircle2, Star, ShieldCheck, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const experts = [
  {
    id: "1",
    name: "Sarah Chen",
    role: "Senior Engineering Manager @ Google",
    rating: 4.9,
    reviews: 124,
    price: "₹1,999",
    duration: "60 min",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
    specialties: ["System Design", "Leadership", "Career Strategy"],
  },
  {
    id: "2",
    name: "David Miller",
    role: "Staff Product Designer @ Meta",
    rating: 4.8,
    reviews: 89,
    price: "₹1,499",
    duration: "45 min",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop",
    specialties: ["UI/UX Design", "Portfolio Review", "Product Thinking"],
  },
];

const timeSlots = ["09:00 AM", "10:30 AM", "02:00 PM", "04:30 PM", "06:00 PM"];

export function ConsultationBooking() {
  const [selectedExpert, setSelectedExpert] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [isBooked, setIsBooked] = useState(false);

  const handleBook = () => {
    if (selectedExpert && selectedDate && selectedTime) {
      setIsBooked(true);
    }
  };

  if (isBooked) {
    return (
      <div className="p-8 flex items-center justify-center min-h-[calc(100vh-64px)]">
        <Card className="bg-zinc-900 border-zinc-800 text-white max-w-md w-full p-8 text-center space-y-6">
          <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10 text-emerald-500" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold">Session Booked!</h2>
            <p className="text-zinc-400">
              Your consultation with {experts.find(e => e.id === selectedExpert)?.name} is confirmed for {format(selectedDate!, "PPP")} at {selectedTime}.
            </p>
          </div>
          <div className="bg-zinc-800 p-4 rounded-xl space-y-2 text-left">
            <div className="flex items-center gap-2 text-sm text-zinc-300">
              <CalendarIcon className="w-4 h-4 text-indigo-400" />
              {format(selectedDate!, "PPP")}
            </div>
            <div className="flex items-center gap-2 text-sm text-zinc-300">
              <Clock className="w-4 h-4 text-indigo-400" />
              {selectedTime} ({experts.find(e => e.id === selectedExpert)?.duration})
            </div>
          </div>
          <Button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold h-12 rounded-xl">
            Add to Calendar
          </Button>
          <Button variant="ghost" onClick={() => setIsBooked(false)} className="text-zinc-500 hover:text-zinc-300">
            Back to Consultations
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold text-white tracking-tight">1:1 Expert Consultation</h2>
        <p className="text-zinc-400">Book a session with industry leaders to accelerate your career.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-indigo-500" />
            Select an Expert
          </h3>
          <div className="grid grid-cols-1 gap-4">
            {experts.map((expert) => (
              <button
                key={expert.id}
                onClick={() => setSelectedExpert(expert.id)}
                className={cn(
                  "flex items-center gap-6 p-6 rounded-2xl border transition-all duration-200 text-left group",
                  selectedExpert === expert.id 
                    ? "bg-indigo-600/10 border-indigo-500 ring-1 ring-indigo-500/50" 
                    : "bg-zinc-900 border-zinc-800 hover:border-zinc-700"
                )}
              >
                <Avatar className="w-20 h-20 border-2 border-zinc-800 group-hover:border-indigo-500/50 transition-colors">
                  <AvatarImage src={expert.image} />
                  <AvatarFallback>{expert.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xl font-bold text-white">{expert.name}</h4>
                    <div className="flex items-center gap-1 text-amber-400 font-bold text-sm">
                      <Star className="w-4 h-4 fill-current" />
                      {expert.rating}
                      <span className="text-zinc-500 font-medium ml-1">({expert.reviews})</span>
                    </div>
                  </div>
                  <p className="text-zinc-400 font-medium">{expert.role}</p>
                  <div className="flex flex-wrap gap-2">
                    {expert.specialties.map((s) => (
                      <Badge key={s} variant="outline" className="bg-zinc-800 border-zinc-700 text-zinc-400 text-[10px] uppercase tracking-wider">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <div className="text-xl font-bold text-white">{expert.price}</div>
                  <div className="text-xs text-zinc-500 font-medium uppercase tracking-widest">{expert.duration}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-indigo-500" />
            Schedule Session
          </h3>
          <Card className="bg-zinc-900 border-zinc-800 text-white p-4">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border-zinc-800"
              disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
            />
            <div className="h-[1px] bg-zinc-800 my-6" />
            <div className="space-y-4">
              <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Available Slots</span>
              <div className="grid grid-cols-2 gap-2">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedTime(slot)}
                    className={cn(
                      "px-4 py-2 rounded-lg border text-sm font-bold transition-all",
                      selectedTime === slot 
                        ? "bg-indigo-600 border-indigo-500 text-white" 
                        : "bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"
                    )}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
            <Button 
              disabled={!selectedExpert || !selectedDate || !selectedTime}
              onClick={handleBook}
              className="w-full mt-8 bg-indigo-600 hover:bg-indigo-500 text-white font-bold h-12 rounded-xl group"
            >
              Confirm & Pay
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
