import {
  IsBoolean,
  IsDateString,
  IsMongoId,
  IsNotEmpty,
  IsOptional,
} from 'class-validator';

export class NotesDto {
  @IsNotEmpty({
    message: 'Title is required',
  })
  title: string;

  @IsNotEmpty({
    message: 'Short description is required',
  })
  short_desc: string;

  @IsNotEmpty({
    message: 'Content is required',
  })
  content: string;

  // PROCESS FIELDS

  @IsOptional()
  @IsBoolean()
  is_paused?: boolean;

  @IsOptional()
  @IsDateString()
  started_at?: Date;

  @IsOptional()
  @IsDateString()
  paused_until?: Date;

  @IsOptional()
  @IsDateString()
  completed_at?: Date;

  @IsOptional()
  @IsDateString()
  expected_completion_date?: Date;
}

export class getnotesDto {
  @IsMongoId({
    message: 'Invalid notebook ID',
  })
  @IsNotEmpty({
    message: 'Please enter valid Notebook ID',
  })
  id: string;
}
