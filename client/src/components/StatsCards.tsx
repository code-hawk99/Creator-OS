import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Rocket, Brain, TrendingUp, Users, ArrowUp } from "lucide-react";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useToast } from "@/hooks/use-toast";

export default function StatsCards() {
  const { toast } = useToast();
  
  // Mock stats data for demonstration
  const stats = {
    projectCount: 12,
    aiInteractions: 847,
    revenue: 2847,
    communityMembers: 1247
  };
  
  const isLoading = false;

  const statsData = [
    {
      icon: Rocket,
      value: (stats as any)?.projectCount || 0,
      label: "Active Projects",
      change: "+3 this week",
      gradient: "creator-gradient",
      emoji: "🚀"
    },
    {
      icon: Brain,
      value: (stats as any)?.aiInteractions || 0,
      label: "AI Interactions",
      change: "+124 today",
      gradient: "creator-gradient-orange",
      emoji: "🤖"
    },
    {
      icon: TrendingUp,
      value: `$${(stats as any)?.revenue || 0}`,
      label: "Revenue",
      change: "+18% vs last month",
      gradient: "creator-gradient",
      emoji: "📈"
    },
    {
      icon: Users,
      value: (stats as any)?.communityMembers || 0,
      label: "Community",
      change: "+47 new members",
      gradient: "creator-gradient-lime",
      emoji: "👥"
    }
  ];

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="glass-panel animate-pulse">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-gray-200 rounded-xl"></div>
                <div className="text-2xl">⏳</div>
              </div>
              <div className="h-8 bg-gray-200 rounded mb-2"></div>
              <div className="h-4 bg-gray-200 rounded mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-20"></div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      {statsData.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.label} className="glass-panel hover:scale-105 transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl ${stat.gradient} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl">{stat.emoji}</span>
              </div>
              <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
              <p className="text-gray-600">{stat.label}</p>
              <div className="mt-2 text-sm text-green-600 flex items-center">
                <ArrowUp className="w-3 h-3 mr-1" />
                {stat.change}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
