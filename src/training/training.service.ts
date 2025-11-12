import { Injectable, Logger } from '@nestjs/common';
import { GeminiService } from '../gemini/gemini.service';

export interface TrainingExample {
  input: string;
  output: string;
}

export interface TrainingData {
  examples: TrainingExample[];
  systemPrompt?: string;
}

@Injectable()
export class TrainingService {
  private readonly logger = new Logger(TrainingService.name);
  private trainingDatasets: Map<string, TrainingData> = new Map();

  constructor(private geminiService: GeminiService) {}

  saveTrainingData(modelId: string, data: TrainingData) {
    this.trainingDatasets.set(modelId, data);
    this.logger.log(`Training data saved for model: ${modelId}`);
    return { success: true, modelId };
  }

  getTrainingData(modelId: string): TrainingData | null {
    return this.trainingDatasets.get(modelId) || null;
  }

  async trainWithExamples(modelId: string) {
    const trainingData = this.getTrainingData(modelId);
    if (!trainingData) {
      throw new Error('Training data not found');
    }

    this.logger.log(`Starting training for model: ${modelId}`);
    
    const context = trainingData.examples.flatMap((ex) => [
      ex.input,
      ex.output,
    ]);

    return {
      modelId,
      status: 'trained',
      examplesCount: trainingData.examples.length,
      message: 'Model context prepared with training examples',
    };
  }

  async predict(modelId: string, input: string) {
    const trainingData = this.getTrainingData(modelId);
    if (!trainingData) {
      throw new Error('Model not found or not trained');
    }

    const context = trainingData.examples.flatMap((ex) => [
      ex.input,
      ex.output,
    ]);

    let fullPrompt = input;
    if (trainingData.systemPrompt) {
      fullPrompt = `${trainingData.systemPrompt}\n\n${input}`;
    }

    const response = await this.geminiService.generateWithContext(
      fullPrompt,
      context,
    );

    return {
      modelId,
      input,
      output: response,
    };
  }

  listModels() {
    return Array.from(this.trainingDatasets.keys()).map((modelId) => ({
      modelId,
      examplesCount: this.trainingDatasets.get(modelId)?.examples.length || 0,
    }));
  }

  deleteModel(modelId: string) {
    const existed = this.trainingDatasets.delete(modelId);
    return { success: existed, modelId };
  }
}