import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { 
  Home, 
  Brain, 
  FolderOpen, 
  PenTool, 
  Settings, 
  BarChart3, 
  Users, 
  Rocket,
  ChevronRight 
} from "lucide-react";

export default function Sidebar() {
  const { user } = useAuth();
  
  // Mock user data for demonstration
  const mockUser = {
    firstName: "Alex",
    email: "alex@creator.com",
    profileImageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100"
  };

  const navItems = [
    { icon: Home, label: "Dashboard", active: true },
    { icon: Brain, label: "AI Assistant" },
    { icon: FolderOpen, label: "Projects" },
    { icon: PenTool, label: "Content Studio" },
    { icon: Settings, label: "Automation" },
    { icon: BarChart3, label: "Analytics" },
    { icon: Users, label: "Community" },
  ];

  return (
    <div className="w-80 glass-panel border-r border-white/20 flex flex-col">
      {/* Logo & Brand */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl creator-gradient flex items-center justify-center">
            <Rocket className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold gradient-text">CreatorOS</h1>
            <p className="text-sm text-gray-600">AI Creative System</p>
          </div>
        </div>
      </div>
      
      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <Button
              key={item.label}
              variant="ghost"
              className={`w-full justify-start gap-3 h-12 transition-all duration-200 hover:scale-105 ${
                item.active 
                  ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-600 border border-blue-500/20" 
                  : "hover:bg-white/20 text-gray-700"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </Button>
          );
        })}
      </nav>
      
      {/* User Profile */}
      <div className="p-4 border-t border-white/10">
        <Button
          variant="ghost"
          className="w-full justify-start gap-3 h-16 hover:bg-white/20 transition-all duration-200"
          onClick={() => window.location.href = '/api/logout'}
        >
          <img 
            src={mockUser.profileImageUrl} 
            alt="User profile" 
            className="w-10 h-10 rounded-full object-cover" 
          />
          <div className="flex-1 text-left">
            <p className="font-medium text-gray-800">
              {mockUser.firstName}
            </p>
            <p className="text-sm text-gray-600">Creator Pro</p>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-400" />
        </Button>
      </div>
    </div>
  );
}
