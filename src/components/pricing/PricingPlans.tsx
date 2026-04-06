import { Check, Crown, Zap, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PricingPlansProps {
  currentPlan: 'Basic' | 'Pro' | 'Premium';
  onUpgrade: (plan: 'Basic' | 'Pro' | 'Premium') => void;
}

const plans = [
  {
    id: "Basic",
    name: "Basic",
    price: "₹0",
    description: "Start your journey for free.",
    icon: Zap,
    color: "zinc",
    features: [
      "Basic roadmap (2 phases)",
      "Limited AI coaching",
      "Progress tracking",
      "Community access",
    ],
    cta: "Current Plan",
  },
  {
    id: "Pro",
    name: "Pro",
    price: "₹999",
    period: "/mo",
    description: "Accelerate your career growth.",
    icon: Star,
    color: "indigo",
    popular: true,
    features: [
      "Full 5-phase roadmap",
      "Unlimited AI coaching",
      "Project suggestions",
      "Resume guidance",
      "Weekly performance tracking",
    ],
    cta: "Upgrade to Pro",
  },
  {
    id: "Premium",
    name: "Premium",
    price: "₹4,999",
    period: "/mo",
    description: "Deep career strategy & coaching.",
    icon: Crown,
    color: "amber",
    features: [
      "Everything in Pro",
      "1:1 Expert consultation",
      "Interview preparation",
      "Networking strategy",
      "Personal branding guidance",
      "Priority support",
    ],
    cta: "Go Premium",
  },
];

export function PricingPlans({ currentPlan, onUpgrade }: PricingPlansProps) {
  return (
    <div className="p-8 space-y-12 max-w-6xl mx-auto">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-white tracking-tight">Choose Your Path</h2>
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
          Unlock advanced features and personalized coaching to reach your career goals faster.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan) => (
          <Card 
            key={plan.id}
            className={cn(
              "bg-zinc-900 border-zinc-800 text-white flex flex-col relative transition-all duration-300 hover:translate-y-[-8px]",
              plan.popular && "border-indigo-500 shadow-2xl shadow-indigo-500/10",
              currentPlan === plan.id && "ring-2 ring-indigo-500 ring-offset-4 ring-offset-zinc-950"
            )}
          >
            {plan.popular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-indigo-600 text-white px-4 py-1 rounded-full font-bold uppercase tracking-wider text-[10px]">
                  Most Popular
                </Badge>
              </div>
            )}

            <CardHeader className="space-y-4 p-8">
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center",
                plan.color === "zinc" ? "bg-zinc-800 text-zinc-400" :
                plan.color === "indigo" ? "bg-indigo-600 text-white" : "bg-amber-500 text-white"
              )}>
                <plan.icon className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <CardTitle className="text-2xl font-bold">{plan.name}</CardTitle>
                <p className="text-sm text-zinc-500">{plan.description}</p>
              </div>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold">{plan.price}</span>
                {plan.period && <span className="text-zinc-500 font-medium">{plan.period}</span>}
              </div>
            </CardHeader>

            <CardContent className="flex-1 p-8 pt-0 space-y-4">
              <div className="h-[1px] bg-zinc-800 mb-6" />
              <ul className="space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-zinc-300">
                    <Check className={cn(
                      "w-4 h-4 mt-0.5",
                      plan.color === "zinc" ? "text-zinc-500" :
                      plan.color === "indigo" ? "text-indigo-400" : "text-amber-400"
                    )} />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>

            <CardFooter className="p-8 pt-0">
              <Button 
                onClick={() => onUpgrade(plan.id as any)}
                disabled={currentPlan === plan.id}
                className={cn(
                  "w-full h-12 font-bold rounded-xl transition-all",
                  plan.popular 
                    ? "bg-indigo-600 hover:bg-indigo-500 text-white" 
                    : "bg-zinc-800 hover:bg-zinc-700 text-white",
                  currentPlan === plan.id && "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 hover:bg-emerald-500/10"
                )}
              >
                {currentPlan === plan.id ? "Active Plan" : plan.cta}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
