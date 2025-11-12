import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Param,
  HttpCode,
} from '@nestjs/common';
import { TrainingService, TrainingData } from './training.service';
import { SaveTrainingDataDto, PredictDto } from './dto/training.dto';

@Controller('training')
export class TrainingController {
  constructor(private readonly trainingService: TrainingService) {}

  @Post('data/:modelId')
  saveTrainingData(
    @Param('modelId') modelId: string,
    @Body() dto: SaveTrainingDataDto,
  ) {
    return this.trainingService.saveTrainingData(modelId, dto);
  }

  @Get('data/:modelId')
  getTrainingData(@Param('modelId') modelId: string): TrainingData | null {
    return this.trainingService.getTrainingData(modelId);
  }

  @Post('train/:modelId')
  @HttpCode(200)
  trainModel(@Param('modelId') modelId: string) {
    return this.trainingService.trainWithExamples(modelId);
  }

  @Post('predict/:modelId')
  predict(@Param('modelId') modelId: string, @Body() dto: PredictDto) {
    return this.trainingService.predict(modelId, dto.input);
  }

  @Get('models')
  listModels() {
    return this.trainingService.listModels();
  }

  @Delete('models/:modelId')
  deleteModel(@Param('modelId') modelId: string) {
    return this.trainingService.deleteModel(modelId);
  }
}