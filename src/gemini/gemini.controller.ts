import { Controller, Post, Body } from '@nestjs/common';
import { GeminiService } from './gemini.service';
import { GenerateContentDto, GenerateWithContextDto } from './dto/gemini.dto';

@Controller('gemini')
export class GeminiController {
  constructor(private readonly geminiService: GeminiService) {}

  @Post('generate')
  async generate(@Body() dto: GenerateContentDto) {
    return {
      response: await this.geminiService.generateContent(
        dto.prompt,
        dto.modelName,
      ),
    };
  }

  @Post('generate-context')
  async generateWithContext(@Body() dto: GenerateWithContextDto) {
    return {
      response: await this.geminiService.generateWithContext(
        dto.prompt,
        dto.context,
        dto.modelName,
      ),
    };
  }

  @Post('embed')
  async embed(@Body() dto: { text: string }) {
    return {
      embedding: await this.geminiService.embedContent(dto.text),
    };
  }
}