import { IsString, IsArray, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class TrainingExampleDto {
  @IsString()
  input: string;

  @IsString()
  output: string;
}

export class SaveTrainingDataDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => TrainingExampleDto)
  examples: TrainingExampleDto[];

  @IsOptional()
  @IsString()
  systemPrompt?: string;
}

export class PredictDto {
  @IsString()
  input: string;
}