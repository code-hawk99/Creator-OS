import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import Sidebar from "@/components/Sidebar";
import StatsCards from "@/components/StatsCards";
import QuickActions from "@/components/QuickActions";
import ProjectCard from "@/components/ProjectCard";
import ChatPanel from "@/components/ChatPanel";
import { Button } from "@/components/ui/button";
import { Bell, Plus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { isUnauthorizedError } from "@/lib/authUtils";

export default function Dashboard() {
  const { toast } = useToast();
  const { user, isAuthenticated, isLoading } = useAuth();

  // Mock data for demonstration
  const projects = [
    {
      id: '1',
      title: 'AI Content Strategy',
      description: 'Developing an AI-powered content creation workflow',
      status: 'in-progress',
      progress: 75,
    },
    {
      id: '2', 
      title: 'Creative Portfolio Website',
      description: 'Building a stunning portfolio to showcase creative work',
      status: 'planning',
      progress: 25,
    },
    {
      id: '3',
      title: 'YouTube Channel Automation',
      description: 'Automating video editing and publishing workflow',
      status: 'completed',
      progress: 100,
    }
  ];
  
  const projectsLoading = false;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-orange-50 flex items-center justify-center">
        <div className="glass-panel p-8 rounded-2xl">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
          <p className="text-center mt-4 text-gray-600">Loading your creative workspace...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-orange-50">
      {/* Sidebar Navigation */}
      <Sidebar />
      
      {/* Main Content Area */}
      <div className="flex-1 flex">
        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Header */}
          <header className="p-6 glass-panel border-b border-white/10">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Good morning, {(user as any)?.firstName || 'Creator'}! 👋
                </h2>
                <p className="text-gray-600 mt-1">Let's create something amazing today</p>
              </div>
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="glass-panel hover:bg-white/20">
                  <Bell className="h-5 w-5 text-gray-600" />
                </Button>
                <Button className="creator-gradient text-white hover:scale-105 transition-all duration-200 ai-glow">
                  <Plus className="w-4 h-4 mr-2" />
                  New Project
                </Button>
              </div>
            </div>
          </header>
          
          {/* Stats Cards */}
          <div className="p-6">
            <StatsCards />
          </div>
          
          {/* Quick Actions */}
          <div className="px-6 mb-6">
            <QuickActions />
          </div>
          
          {/* Recent Projects */}
          <div className="px-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Recent Projects</h3>
              <Button variant="ghost" className="text-blue-600 hover:text-purple-600">
                View All
              </Button>
            </div>
            
            {projectsLoading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="glass-panel p-6 rounded-2xl animate-pulse">
                    <div className="w-full h-32 bg-gray-200 rounded-xl mb-4"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 bg-gray-200 rounded mb-4"></div>
                    <div className="flex justify-between">
                      <div className="h-3 bg-gray-200 rounded w-20"></div>
                      <div className="h-3 bg-gray-200 rounded w-16"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : projects && (projects as any[]).length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {(projects as any[]).slice(0, 3).map((project: any, index: number) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </div>
            ) : (
              <div className="glass-panel p-12 rounded-2xl text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl creator-gradient flex items-center justify-center">
                  <Plus className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-gray-800 mb-2">No projects yet</h4>
                <p className="text-gray-600 mb-6">Start creating your first project with AI assistance</p>
                <Button className="creator-gradient text-white hover:scale-105 transition-all duration-200">
                  Create Your First Project
                </Button>
              </div>
            )}
          </div>
          
          {/* AI Insights */}
          <div className="px-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">AI Insights & Recommendations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="glass-panel p-6 rounded-2xl ai-glow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl creator-gradient flex items-center justify-center">
                    <Plus className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="font-semibold text-gray-800">Content Optimization</h4>
                </div>
                <p className="text-gray-600 mb-4">
                  Start your creative journey by building your first project. The AI assistant can help you brainstorm ideas and create amazing content.
                </p>
                <Button variant="ghost" className="text-blue-600 hover:text-purple-600 font-medium">
                  Get Started <span className="ml-1">→</span>
                </Button>
              </div>
              
              <div className="glass-panel p-6 rounded-2xl ai-glow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl creator-gradient-orange flex items-center justify-center">
                    <Plus className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="font-semibold text-gray-800">Growth Opportunity</h4>
                </div>
                <p className="text-gray-600 mb-4">
                  Explore the AI chat feature to get personalized recommendations and creative assistance for all your projects.
                </p>
                <Button variant="ghost" className="text-blue-600 hover:text-purple-600 font-medium">
                  Explore AI Chat <span className="ml-1">→</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* AI Chat Sidebar */}
        <ChatPanel />
      </div>
    </div>
  );
}
