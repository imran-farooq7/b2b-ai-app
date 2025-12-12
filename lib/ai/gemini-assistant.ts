// lib/ai/gemini-assistant.ts
import { GoogleGenAI } from "@google/genai";

// Types
export interface GeminiConfig {
  apiKey: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface BriefGenerationInput {
  content: string;
  preferences: Record<string, any>;
}

export interface Manufacturer {
  id: string;
  name: string;
  capabilities: string[];
  location: string;
  certifications: string[];
  minOrderQuantity?: number;
  maxOrderQuantity?: number;
  leadTime?: string;
  rating?: number;
}

export interface ChatContext {
  userType: "brand" | "manufacturer";
  chatHistory?: Array<{ role: "user" | "assistant"; content: string }>;
  projectContext?: Record<string, any>;
}

// Initialize Gemini Client
export const createGeminiClient = (config: GeminiConfig) => {
  if (!config.apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  return new GoogleGenAI({
    apiKey: config.apiKey,
  });
};

// Default configuration
const DEFAULT_CONFIG: Partial<GeminiConfig> = {
  model: "gemini-2.5-flash",
  temperature: 0.7,
  maxTokens: 2048,
};

// Create a configured AI instance
export const createAI = (config: GeminiConfig) => {
  const client = createGeminiClient(config);
  const settings = { ...DEFAULT_CONFIG, ...config };

  return {
    // 1. Generate Manufacturing Briefs
    generateBrief: async (input: BriefGenerationInput) => {
      const prompt = `
        You are an expert manufacturing consultant. Generate a detailed manufacturing brief based on:
        
        Client Description: "${input.content}"
        
        Client Preferences: ${JSON.stringify(input.preferences, null, 2)}
        
        Provide a structured JSON response with these fields:
        {
          "title": "Brief title summarizing the project",
          "description": "Detailed product description and requirements",
          "category": "Most relevant manufacturing category",
          "requirements": ["key requirement 1", "key requirement 2"],
          "estimatedQuantity": number,
          "budgetRange": {"min": number, "max": number},
          "timeline": "Production timeline estimate",
          "technicalSpecifications": "Any technical details",
          "qualityStandards": ["ISO standards or other certifications required"]
        }
        
        Focus on manufacturing feasibility, material considerations, and production constraints.
      `;

      try {
        const response = await client.models.generateContent({
          model: settings.model!,
          contents: prompt,
          config: {
            temperature: settings.temperature!,
            maxOutputTokens: settings.maxTokens!,
          },
        });

        const generatedText = response.text;
        if (!generatedText) {
          throw new Error("Empty response from Gemini API");
        }
        return parseJSONResponse(generatedText);
      } catch (error) {
        console.error("Gemini API Error:", error);
        throw new Error("Failed to generate brief");
      }
    },

    // 2. Match Manufacturers with Advanced Reasoning
    matchManufacturers: async (brief: any, manufacturers: Manufacturer[]) => {
      const prompt = `
        Analyze this manufacturing brief and match it with suitable manufacturers.
        
        BRIEF DETAILS:
        ${JSON.stringify(brief, null, 2)}
        
        MANUFACTURER DATABASE (${manufacturers.length} entries):
        ${JSON.stringify(manufacturers.slice(0, 10), null, 2)}
        
        Provide analysis in this JSON format:
        {
          "matches": [
            {
              "manufacturerId": "id",
              "matchScore": 0-100,
              "reasoning": "Why this is a good match",
              "strengths": ["capability 1", "capability 2"],
              "recommendedNextSteps": ["action items"]
            }
          ],
          "summary": "Overall analysis",
          "recommendedTop3": ["manufacturerId1", "manufacturerId2", "manufacturerId3"]
        }
      `;

      const response = await client.models.generateContent({
        model: settings.model!,
        contents: prompt,
        config: {
          temperature: 0.3,
          maxOutputTokens: 4096,
        },
      });
      if (!response.text) {
        throw new Error("Empty response from Gemini API");
      }

      return parseJSONResponse(response.text);
    },

    // 3. Chat Assistant with Streaming Support
    chatAssistant: async (
      query: string,
      context: ChatContext,
      onStream?: (chunk: string) => void
    ) => {
      const systemPrompt = buildSystemPrompt(context);

      if (onStream) {
        // Stream response for real-time chat
        const stream = await client.models.generateContentStream({
          model: settings.model!,
          contents: [
            { role: "user", parts: [{ text: systemPrompt }] },
            { role: "user", parts: [{ text: query }] },
          ],
        });

        let fullResponse = "";
        for await (const chunk of stream) {
          const text = chunk.text;
          fullResponse += text;
          onStream(text!);
        }

        return fullResponse;
      } else {
        // Single response
        const response = await client.models.generateContent({
          model: settings.model!,
          contents: [
            { role: "user", parts: [{ text: systemPrompt }] },
            { role: "user", parts: [{ text: query }] },
          ],
        });

        return response.text;
      }
    },

    // 4. Generate Proposal Recommendations
    analyzeProposal: async (proposal: any, marketData: any) => {
      const prompt = `
        Analyze this manufacturing proposal:
        
        PROPOSAL: ${JSON.stringify(proposal, null, 2)}
        
        MARKET DATA: ${JSON.stringify(marketData, null, 2)}
        
        Provide insights in JSON format.
      `;

      const response = await client.models.generateContent({
        model: "gemini-2.5-pro", // Use Pro model for complex analysis
        contents: prompt,
        config: {
          temperature: 0.2,
          maxOutputTokens: 2048,
        },
      });
      if (!response.text) {
        throw new Error("Empty response from Gemini API");
      }

      return parseJSONResponse(response.text);
    },

    // 5. Check manufacturing feasibility
    checkFeasibility: async (productSpecs: any, capabilities: string[]) => {
      const prompt = `
        Check manufacturing feasibility:
        
        Product Specifications: ${JSON.stringify(productSpecs, null, 2)}
        Available Capabilities: ${JSON.stringify(capabilities, null, 2)}
        
        Provide feasibility analysis in JSON.
      `;

      const response = await client.models.generateContent({
        model: settings.model!,
        contents: prompt,
      });
      if (!response.text) {
        throw new Error("Empty response from Gemini API");
      }
      return parseJSONResponse(response.text);
    },

    // Get configuration
    getConfig: () => ({ ...settings }),
  };
};

// Helper Functions
const buildSystemPrompt = (context: ChatContext): string => {
  return `
    You are an expert manufacturing consultant for a B2B platform.
    
    USER CONTEXT:
    - User type: ${context.userType}
    ${
      context.projectContext
        ? `- Project: ${JSON.stringify(context.projectContext)}`
        : ""
    }
    
    ${
      context.chatHistory
        ? `CHAT HISTORY: ${context.chatHistory
            .map((m) => `${m.role}: ${m.content}`)
            .join("\n")}`
        : ""
    }
    
    Respond with actionable, specific manufacturing advice.
  `;
};

const parseJSONResponse = (text: string): any => {
  try {
    // Try to find JSON in the response
    const jsonMatch =
      text.match(/```json\n([\s\S]*?)\n```/) || text.match(/{[\s\S]*?}/);

    if (jsonMatch) {
      const jsonStr = jsonMatch[0].replace(/```json|```/g, "").trim();
      return JSON.parse(jsonStr);
    }

    // Fallback to structured parsing
    return extractStructuredData(text);
  } catch (error) {
    console.error("JSON parsing error:", error);
    return { error: "Failed to parse AI response", raw: text };
  }
};

const extractStructuredData = (text: string): Record<string, any> => {
  const result: Record<string, any> = {};

  const patterns = {
    title: /title[:\s]+([^\n]+)/i,
    description: /description[:\s]+([^\n]+(?:\n[^\n]+)*)/i,
    category: /category[:\s]+([^\n]+)/i,
    requirements: /requirements[:\s]+([^\n]+(?:\n[^\n]+)*)/i,
  };

  Object.entries(patterns).forEach(([key, pattern]) => {
    const match = text.match(pattern);
    if (match) result[key] = match[1].trim();
  });

  return result;
};

// Factory function to create AI instance with defaults
export const createManufacturingAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is required");
  }

  return createAI({
    apiKey,
    model: "gemini-2.5-flash",
    temperature: 0.7,
    maxTokens: 2048,
  });
};

// Hook for React components
export const useGeminiAssistant = () => {
  const ai = createManufacturingAI();

  return {
    generateBrief: ai.generateBrief,
    matchManufacturers: ai.matchManufacturers,
    chatAssistant: ai.chatAssistant,
    analyzeProposal: ai.analyzeProposal,
    checkFeasibility: ai.checkFeasibility,
    getConfig: ai.getConfig,
  };
};
