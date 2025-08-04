import { Button } from "@/components/ui/button";
import { PenTool, Video, Palette, Bot } from "lucide-react";

export default function QuickActions() {
  const actions = [
    {
      icon: PenTool,
      label: "Write Article",
      gradient: "creator-gradient"
    },
    {
      icon: Video,
      label: "Create Video",
      gradient: "creator-gradient-orange"
    },
    {
      icon: Palette,
      label: "Design",
      gradient: "creator-gradient"
    },
    {
      icon: Bot,
      label: "AI Assistant",
      gradient: "creator-gradient-lime"
    }
  ];

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <Button
              key={action.label}
              variant="ghost"
              className="glass-panel p-4 h-auto flex-col gap-3 hover:scale-105 transition-all duration-200 hover:bg-white/20"
            >
              <div className={`w-12 h-12 rounded-xl ${action.gradient} flex items-center justify-center`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <span className="font-medium text-gray-800">{action.label}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
