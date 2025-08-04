import type { Express } from "express";
import { createServer, type Server } from "http";
import { Server as SocketServer } from "socket.io";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { AIService } from "./openai";
import { insertProjectSchema, insertConversationSchema, insertMessageSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // User stats
  app.get('/api/user/stats', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const stats = await storage.getUserStats(userId);
      res.json(stats);
    } catch (error) {
      console.error("Error fetching user stats:", error);
      res.status(500).json({ message: "Failed to fetch user stats" });
    }
  });

  // Projects routes
  app.get('/api/projects', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const projects = await storage.getProjects(userId);
      res.json(projects);
    } catch (error) {
      console.error("Error fetching projects:", error);
      res.status(500).json({ message: "Failed to fetch projects" });
    }
  });

  app.post('/api/projects', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const projectData = insertProjectSchema.parse({ ...req.body, userId });
      const project = await storage.createProject(projectData);
      res.json(project);
    } catch (error) {
      console.error("Error creating project:", error);
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid project data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create project" });
      }
    }
  });

  // Conversations routes
  app.get('/api/conversations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const conversations = await storage.getConversations(userId);
      res.json(conversations);
    } catch (error) {
      console.error("Error fetching conversations:", error);
      res.status(500).json({ message: "Failed to fetch conversations" });
    }
  });

  app.post('/api/conversations', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const conversationData = insertConversationSchema.parse({ ...req.body, userId });
      const conversation = await storage.createConversation(conversationData);
      res.json(conversation);
    } catch (error) {
      console.error("Error creating conversation:", error);
      res.status(500).json({ message: "Failed to create conversation" });
    }
  });

  app.get('/api/conversations/:id/messages', isAuthenticated, async (req: any, res) => {
    try {
      const conversationId = req.params.id;
      const messages = await storage.getMessages(conversationId);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  // Simple AI chat route (no auth required for demo)
  app.post('/api/ai/chat', async (req: any, res) => {
    try {
      const { message } = req.body;
      
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Message is required' });
      }

      // For demo purposes, return smart contextual responses
      let response = "";
      const lowerMessage = message.toLowerCase();
      
      if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
        response = "Hello! I'm your AI creative assistant. I'm here to help you with content creation, project planning, writing, design ideas, and more. What creative project are you working on today?";
      } else if (lowerMessage.includes('project') || lowerMessage.includes('idea')) {
        response = "I'd love to help you brainstorm some project ideas! Here are a few creative directions you might explore:\n\n• AI-powered content creation workflow\n• Interactive storytelling platform\n• Personal brand automation system\n• Creative portfolio website\n• Social media content scheduler\n\nWhich of these interests you, or would you like ideas in a specific domain?";
      } else if (lowerMessage.includes('write') || lowerMessage.includes('content')) {
        response = "I can definitely help with content creation! I can assist with:\n\n• Blog post outlines and drafts\n• Social media captions\n• Email newsletters\n• Product descriptions\n• Creative storytelling\n• Technical documentation\n\nWhat type of content would you like to create? Just give me a topic or brief, and I'll help you craft something amazing!";
      } else if (lowerMessage.includes('design') || lowerMessage.includes('ui')) {
        response = "Great choice! Design is such an important part of any creative project. I can help you with:\n\n• Color palette suggestions\n• Layout and composition ideas\n• Typography recommendations\n• User experience flow\n• Brand identity concepts\n• Creative inspiration\n\nWhat kind of design project are you working on? Share some details and I'll provide tailored suggestions!";
      } else if (lowerMessage.includes('help') || lowerMessage.includes('?')) {
        response = "I'm here to be your creative partner! I can help you with:\n\n🎨 **Creative Projects**: Brainstorming, planning, and execution\n✍️ **Content Creation**: Writing, editing, and optimization\n🎯 **Strategy**: Marketing, branding, and audience growth\n🔧 **Technical Support**: Workflows, automation, and tools\n💡 **Problem Solving**: Creative solutions and innovation\n\nWhat specific challenge or project can I help you with today?";
      } else {
        const responses = [
          "That's an interesting perspective! Let me help you explore that further. What specific aspects would you like to dive deeper into?",
          "I love creative challenges like this! Here's how we could approach it step by step...",
          "Great question! Based on what you've shared, I'd recommend focusing on these key areas first...",
          "This sounds like an exciting project! Let's break it down and create a clear action plan.",
          "I can definitely help you with that! Here are some creative approaches we could take..."
        ];
        response = responses[Math.floor(Math.random() * responses.length)];
      }

      res.json({ 
        response,
        remainingRequests: 95 // Mock remaining requests for demo
      });
    } catch (error) {
      console.error('AI chat error:', error);
      res.status(500).json({ error: 'Failed to process AI request' });
    }
  });

  // Original authenticated AI route
  app.post('/api/ai/chat-auth', isAuthenticated, async (req: any, res) => {
    try {
      const { message, conversationId } = req.body;
      const userId = req.user.claims.sub;

      if (!message || !conversationId) {
        return res.status(400).json({ message: "Message and conversation ID are required" });
      }

      // Save user message
      await storage.addMessage({
        conversationId,
        role: 'user',
        content: message,
      });

      // Get conversation history for context
      const messages = await storage.getMessages(conversationId);
      const chatHistory = messages.map(m => ({
        role: m.role as 'user' | 'assistant' | 'system',
        content: m.content,
      }));

      // Get AI response
      const aiResponse = await AIService.sendMessage(chatHistory);

      // Save AI response
      const aiMessage = await storage.addMessage({
        conversationId,
        role: 'assistant',
        content: aiResponse,
      });

      res.json({ 
        message: aiMessage,
        remainingRequests: AIService.getRemainingRequests()
      });
    } catch (error: any) {
      console.error("Error in AI chat:", error);
      res.status(500).json({ message: error.message || "AI service unavailable" });
    }
  });

  app.post('/api/ai/project-ideas', isAuthenticated, async (req: any, res) => {
    try {
      const { topic } = req.body;
      if (!topic) {
        return res.status(400).json({ message: "Topic is required" });
      }

      const ideas = await AIService.generateProjectIdeas(topic);
      res.json({ ideas, remainingRequests: AIService.getRemainingRequests() });
    } catch (error: any) {
      console.error("Error generating project ideas:", error);
      res.status(500).json({ message: error.message || "Failed to generate ideas" });
    }
  });

  app.post('/api/ai/analyze-content', isAuthenticated, async (req: any, res) => {
    try {
      const { content } = req.body;
      if (!content) {
        return res.status(400).json({ message: "Content is required" });
      }

      const analysis = await AIService.analyzeContent(content);
      res.json({ ...analysis, remainingRequests: AIService.getRemainingRequests() });
    } catch (error: any) {
      console.error("Error analyzing content:", error);
      res.status(500).json({ message: error.message || "Failed to analyze content" });
    }
  });

  // Create HTTP server and Socket.IO
  const httpServer = createServer(app);
  const io = new SocketServer(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"]
    }
  });

  // Socket.IO for real-time AI chat
  io.on('connection', (socket) => {
    console.log('User connected to AI chat');

    socket.on('join-conversation', (conversationId) => {
      socket.join(conversationId);
    });

    socket.on('ai-message', async (data) => {
      try {
        const { message, conversationId, userId } = data;
        
        // Save user message
        await storage.addMessage({
          conversationId,
          role: 'user',
          content: message,
        });

        // Emit typing indicator
        socket.to(conversationId).emit('ai-typing', true);

        // Get AI response
        const messages = await storage.getMessages(conversationId);
        const chatHistory = messages.map(m => ({
          role: m.role as 'user' | 'assistant' | 'system',
          content: m.content,
        }));

        const aiResponse = await AIService.sendMessage(chatHistory);

        // Save AI response
        const aiMessage = await storage.addMessage({
          conversationId,
          role: 'assistant',
          content: aiResponse,
        });

        // Emit AI response
        socket.to(conversationId).emit('ai-typing', false);
        io.to(conversationId).emit('ai-response', {
          message: aiMessage,
          remainingRequests: AIService.getRemainingRequests()
        });
      } catch (error: any) {
        socket.emit('ai-error', { message: error.message });
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected from AI chat');
    });
  });

  return httpServer;
}
