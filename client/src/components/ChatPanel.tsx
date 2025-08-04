import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Bot, User, Mic, Send, PenTool, Lightbulb, Code, BarChart3 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import type { Message, Conversation } from "@shared/schema";

export default function ChatPanel() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<any[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const { toast } = useToast();

  // Mock user data
  const mockUser = {
    firstName: "Alex",
    profileImageUrl: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60"
  };

  const messagesLoading = false;

  // Send message to AI API
  const sendMessage = async (messageContent: string) => {
    if (!messageContent.trim()) return;
    
    // Add user message
    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: messageContent,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setMessage("");
    setIsTyping(true);

    try {
      // Call the AI API
      const response = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: messageContent })
      });

      if (!response.ok) {
        throw new Error('Failed to get AI response');
      }

      const data = await response.json();

      const assistantMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response,
        timestamp: new Date()
      };

      setIsTyping(false);
      setMessages(prev => [...prev, assistantMessage]);
      
      toast({
        title: "AI Response Generated",
        description: `${data.remainingRequests || 95} requests remaining this hour`,
      });
    } catch (error) {
      setIsTyping(false);
      toast({
        title: "Error",
        description: "Failed to get AI response. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || isTyping) return;
    
    sendMessage(message);
  };

  const quickActions = [
    { icon: PenTool, label: "Write Content" },
    { icon: Lightbulb, label: "Get Ideas" },
    { icon: Code, label: "Code Helper" },
    { icon: BarChart3, label: "Analyze Data" }
  ];

  return (
    <div className="w-96 glass-panel border-l border-white/20 flex flex-col">
      {/* Chat Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl creator-gradient flex items-center justify-center ai-glow">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800">AI Assistant</h3>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-sm text-gray-600">Online & Ready</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* Chat Messages */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {messagesLoading ? (
          <div className="flex items-center justify-center h-32">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        ) : messages && (messages as any[]).length > 0 ? (
          (messages as any[]).map((msg: Message) => (
            <div key={msg.id} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full creator-gradient flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}
              
              <Card className={`max-w-xs ${msg.role === 'assistant' ? 'glass-panel ai-glow' : 'glass-panel bg-gradient-to-r from-blue-500/20 to-purple-500/20'}`}>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-800 whitespace-pre-wrap">{msg.content}</p>
                  <span className="text-xs text-gray-500 mt-2 block">
                    {msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString() : 'Now'}
                  </span>
                </CardContent>
              </Card>
              
              {msg.role === 'user' && (
                <img 
                  src={mockUser.profileImageUrl} 
                  alt="User" 
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0" 
                />
              )}
            </div>
          ))
        ) : (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full creator-gradient flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <Card className="glass-panel max-w-xs ai-glow">
              <CardContent className="p-4">
                <p className="text-sm text-gray-800">
                  Hello {mockUser.firstName}! I'm here to help you create amazing content. What would you like to work on today?
                </p>
                <span className="text-xs text-gray-500 mt-2 block">Just now</span>
              </CardContent>
            </Card>
          </div>
        )}
        
        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full creator-gradient flex items-center justify-center flex-shrink-0">
              <Bot className="w-4 h-4 text-white" />
            </div>
            <Card className="glass-panel ai-glow">
              <CardContent className="p-4">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-bounce"></div>
                  <div className="w-2 h-2 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 rounded-full bg-orange-500 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      {/* Quick Actions */}
      <div className="p-4 border-t border-white/10">
        <div className="grid grid-cols-2 gap-2 mb-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <Button
                key={action.label}
                variant="ghost"
                size="sm"
                className="glass-panel hover:bg-white/20 transition-all duration-200 text-xs font-medium text-gray-700"
                onClick={() => setMessage(action.label.toLowerCase())}
              >
                <Icon className="w-3 h-3 mr-2" />
                {action.label}
              </Button>
            );
          })}
        </div>
      </div>
      
      {/* Chat Input */}
      <div className="p-4 border-t border-white/10">
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <div className="flex-1 relative">
            <Input 
              type="text" 
              placeholder="Ask AI anything..." 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="glass-panel border-0 focus:ring-2 focus:ring-blue-500/50 text-gray-800 placeholder-gray-500 pr-12"
              disabled={isTyping}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-600 h-8 w-8"
            >
              <Mic className="h-4 w-4" />
            </Button>
          </div>
          <Button 
            type="submit"
            className="creator-gradient text-white hover:scale-105 transition-all duration-200 ai-glow"
            disabled={!message.trim() || isTyping}
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}
