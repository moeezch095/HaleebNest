// import { IsString, IsArray, IsDateString, IsOptional } from 'class-validator';

// export class HistoricalDto {
//   @IsDateString()
//   start_date: string;

//   @IsDateString()
//   end_date: string;

//   @IsArray()
//   @IsString({ each: true })
//   location: string[]; // Array of tags like ['TT1001_Scaled', 'TT1002_Scaled']
// }

// export class HistoricalDataPoint {
//   date: string;
//   values: number;
// }

// export class HistoricalResponseDto {
//   [key: string]: HistoricalDataPoint[];
// }