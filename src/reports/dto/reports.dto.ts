// src/report/dto/report-request.dto.ts
import { IsDateString, IsArray, IsOptional } from 'class-validator';

export class ReportRequestDto {
  @IsDateString()
  start_date: string;

  @IsDateString()
  end_date: string;

  @IsArray()
  @IsOptional()
  selected_temperatures?: string[];

  @IsArray()
  @IsOptional()
  selected_pressure?: string[];
}

// src/report/dto/report-response.dto.ts
export class ReportDataDto {
  date: string;
  time: string;
  [key: string]: any; // Dynamic fields for sensors
}

export class ReportResponseDto {
  success: boolean;
  data: ReportDataDto[];
  totalRecords: number;
  startDate: string;
  endDate: string;
  selectedTags: string[];
}