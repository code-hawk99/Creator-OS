import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Rocket, Brain, Sparkles, Users, Zap, Palette } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-orange-50">
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-16 h-16 rounded-2xl creator-gradient flex items-center justify-center">
              <Rocket className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold gradient-text">CreatorOS</h1>
          </div>
          <p className="text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            The AI-powered creative operating system that transforms your ideas into reality
          </p>
          <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto">
            Write, design, automate, and grow your creative empire with intelligent AI assistance, 
            real-time collaboration, and powerful workflow automation.
          </p>
          
          <Button
            size="lg"
            className="creator-gradient text-white px-12 py-6 text-lg font-semibold hover:scale-105 transition-all duration-200 ai-glow"
            onClick={() => window.location.href = '/api/login'}
          >
            <Sparkles className="w-6 h-6 mr-3" />
            Start Creating Now
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          <Card className="glass-panel hover:scale-105 transition-all duration-200 animate-float">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl creator-gradient flex items-center justify-center">
                <Brain className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">AI-Powered Assistant</h3>
              <p className="text-gray-600">
                Get real-time creative assistance, content generation, and smart recommendations 
                powered by advanced AI technology.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-panel hover:scale-105 transition-all duration-200 animate-float" style={{ animationDelay: '0.5s' }}>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl creator-gradient-orange flex items-center justify-center">
                <Palette className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Creative Studio</h3>
              <p className="text-gray-600">
                Complete suite of creative tools for writing, designing, and building 
                with AI-enhanced workflows and templates.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-panel hover:scale-105 transition-all duration-200 animate-float" style={{ animationDelay: '1s' }}>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl creator-gradient-lime flex items-center justify-center">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Smart Automation</h3>
              <p className="text-gray-600">
                Automate repetitive tasks, schedule content, and optimize your creative 
                workflow with intelligent automation.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-panel hover:scale-105 transition-all duration-200 animate-float" style={{ animationDelay: '1.5s' }}>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl creator-gradient flex items-center justify-center">
                <Users className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Community Hub</h3>
              <p className="text-gray-600">
                Connect with fellow creators, share projects, and collaborate 
                in a vibrant creative community.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-panel hover:scale-105 transition-all duration-200 animate-float" style={{ animationDelay: '2s' }}>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl creator-gradient-orange flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Instant Deploy</h3>
              <p className="text-gray-600">
                Deploy your content and projects instantly to any platform 
                with one-click publishing and distribution.
              </p>
            </CardContent>
          </Card>

          <Card className="glass-panel hover:scale-105 transition-all duration-200 animate-float" style={{ animationDelay: '2.5s' }}>
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl creator-gradient-lime flex items-center justify-center">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">Scale & Grow</h3>
              <p className="text-gray-600">
                Analytics, insights, and growth tools to help you scale 
                your creative business and reach more people.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* CTA Section */}
        <div className="text-center glass-panel p-12 rounded-3xl">
          <h2 className="text-3xl font-bold gradient-text mb-6">
            Ready to Transform Your Creative Process?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of creators who are already using AI to supercharge their creativity 
            and build amazing projects faster than ever before.
          </p>
          <Button
            size="lg"
            className="creator-gradient text-white px-12 py-6 text-lg font-semibold hover:scale-105 transition-all duration-200 ai-glow"
            onClick={() => window.location.href = '/api/login'}
          >
            <Brain className="w-6 h-6 mr-3" />
            Get Started Free
          </Button>
        </div>
      </div>
    </div>
  );
}
