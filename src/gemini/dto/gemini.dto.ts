import { IsString, IsOptional, IsArray } from 'class-validator';

export class GenerateContentDto {
  @IsString()
  prompt: string;

  @IsOptional()
  @IsString()
  modelName?: string;
}

export class GenerateWithContextDto {
  @IsString()
  prompt: string;

  @IsArray()
  @IsString({ each: true })
  context: string[];

  @IsOptional()
  @IsString()
  modelName?: string;
}