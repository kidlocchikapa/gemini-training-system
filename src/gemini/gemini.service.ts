import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';

@Injectable()
export class GeminiService {
  private genAI: GoogleGenerativeAI;
  private readonly logger = new Logger(GeminiService.name);

  constructor(private configService: ConfigService) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');
    
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not defined in environment variables');
    }
    
    this.genAI = new GoogleGenerativeAI(apiKey);
  }

  async generateContent(prompt: string, modelName = 'gemini-1.5-flash') {
    try {
      const model = this.genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      this.logger.error(`Error generating content: ${error.message}`);
      throw error;
    }
  }

  async generateWithContext(
    prompt: string,
    context: string[],
    modelName = 'gemini-1.5-flash',
  ) {
    try {
      const model = this.genAI.getGenerativeModel({ model: modelName });
      const chat = model.startChat({
        history: context.map((msg, idx) => ({
          role: idx % 2 === 0 ? 'user' : 'model',
          parts: [{ text: msg }],
        })),
      });

      const result = await chat.sendMessage(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      this.logger.error(`Error generating with context: ${error.message}`);
      throw error;
    }
  }

  async embedContent(text: string) {
    try {
      const model = this.genAI.getGenerativeModel({
        model: 'text-embedding-004',
      });
      const result = await model.embedContent(text);
      return result.embedding;
    } catch (error) {
      this.logger.error(`Error embedding content: ${error.message}`);
      throw error;
    }
  }
}