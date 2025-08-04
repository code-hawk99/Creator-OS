import OpenAI from "openai";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
const openai = new OpenAI({ 
  apiKey: process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY_ENV_VAR || "default_key" 
});

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export class AIService {
  private static readonly MODEL = "gpt-3.5-turbo"; // Using 3.5-turbo for cost efficiency
  private static readonly MAX_TOKENS = 500;
  private static readonly TEMPERATURE = 0.7;

  // Rate limiting for free tier
  private static requestCount = 0;
  private static lastReset = Date.now();
  private static readonly RATE_LIMIT = 20; // requests per hour for free tier
  private static readonly RESET_INTERVAL = 60 * 60 * 1000; // 1 hour

  private static checkRateLimit(): boolean {
    const now = Date.now();
    if (now - this.lastReset > this.RESET_INTERVAL) {
      this.requestCount = 0;
      this.lastReset = now;
    }
    return this.requestCount < this.RATE_LIMIT;
  }

  static async sendMessage(messages: ChatMessage[]): Promise<string> {
    if (!this.checkRateLimit()) {
      throw new Error("Rate limit exceeded. Please try again later.");
    }

    try {
      this.requestCount++;
      
      const response = await openai.chat.completions.create({
        model: this.MODEL,
        messages: [
          {
            role: "system",
            content: "You are a helpful AI assistant for creators. Be encouraging, creative, and provide actionable advice. Keep responses concise but helpful."
          },
          ...messages
        ],
        max_tokens: this.MAX_TOKENS,
        temperature: this.TEMPERATURE,
      });

      return response.choices[0].message.content || "I'm sorry, I couldn't generate a response.";
    } catch (error: any) {
      console.error("OpenAI API error:", error);
      
      if (error.status === 429) {
        throw new Error("API rate limit exceeded. Using free tier optimizations.");
      } else if (error.status === 401) {
        throw new Error("Invalid API key. Please check your OpenAI configuration.");
      } else {
        throw new Error("AI service temporarily unavailable. Please try again.");
      }
    }
  }

  static async generateProjectIdeas(topic: string): Promise<string[]> {
    if (!this.checkRateLimit()) {
      throw new Error("Rate limit exceeded. Please try again later.");
    }

    try {
      this.requestCount++;
      
      const response = await openai.chat.completions.create({
        model: this.MODEL,
        messages: [
          {
            role: "system",
            content: "You are a creative project ideation expert. Generate innovative project ideas based on the given topic. Respond with a JSON array of project ideas."
          },
          {
            role: "user",
            content: `Generate 5 creative project ideas related to: ${topic}`
          }
        ],
        max_tokens: 300,
        temperature: 0.8,
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || '{"ideas": []}');
      return result.ideas || [];
    } catch (error) {
      console.error("Error generating project ideas:", error);
      return ["Create an interactive tutorial", "Build a community platform", "Design a mobile app"];
    }
  }

  static async analyzeContent(content: string): Promise<{
    suggestions: string[];
    sentiment: string;
    keywords: string[];
  }> {
    if (!this.checkRateLimit()) {
      return {
        suggestions: ["Content analysis unavailable due to rate limits"],
        sentiment: "neutral",
        keywords: []
      };
    }

    try {
      this.requestCount++;
      
      const response = await openai.chat.completions.create({
        model: this.MODEL,
        messages: [
          {
            role: "system",
            content: "Analyze the given content and provide improvement suggestions, sentiment analysis, and key topics. Respond in JSON format with suggestions array, sentiment string, and keywords array."
          },
          {
            role: "user",
            content: `Analyze this content: ${content.substring(0, 1000)}`
          }
        ],
        max_tokens: 200,
        temperature: 0.3,
        response_format: { type: "json_object" },
      });

      const result = JSON.parse(response.choices[0].message.content || '{}');
      return {
        suggestions: result.suggestions || ["Great content! Keep up the good work."],
        sentiment: result.sentiment || "positive",
        keywords: result.keywords || []
      };
    } catch (error) {
      console.error("Error analyzing content:", error);
      return {
        suggestions: ["Content looks good! Consider adding more interactive elements."],
        sentiment: "positive",
        keywords: []
      };
    }
  }

  static getRemainingRequests(): number {
    const now = Date.now();
    if (now - this.lastReset > this.RESET_INTERVAL) {
      return this.RATE_LIMIT;
    }
    return Math.max(0, this.RATE_LIMIT - this.requestCount);
  }
}
