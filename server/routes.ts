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

  // AI routes
  app.post('/api/ai/chat', isAuthenticated, async (req: any, res) => {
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
