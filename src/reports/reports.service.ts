// src/reports/reports.service.ts
import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';
import { ReportDataDto, ReportRequestDto, ReportResponseDto } from './dto/reports.dto';

@Injectable()
export class ReportService {
  constructor(
    @InjectConnection() private connection: Connection,
  ) {}

  async generateReport(reportDto: ReportRequestDto): Promise<ReportResponseDto> {
    // Step 1: Selected tags ko combine karo
    const selectedTags = [
      ...(reportDto.selected_temperatures || []),
      ...(reportDto.selected_pressure || [])
    ];

    // Step 2: Date range banao (PKT timezone mein)
    const startDateTime = `${reportDto.start_date}T00:00:00.000+05:00`;
    const endDateTime = `${reportDto.end_date}T23:59:59.999+05:00`;

    // Step 3: MongoDB aggregation pipeline banayo
    const pipeline = this.buildReportPipeline(startDateTime, endDateTime, selectedTags);

    // Step 4: Query execute karo
    const collection = this.connection.collection('haleeb');
    const results = await collection.aggregate(pipeline).toArray();

    console.log('📊 Total documents found:', results.length);
    console.log('🔍 First document:', results[0]);

    // Step 5: Response format karo
    const formattedData = this.formatReportData(results, selectedTags);

    return {
      success: true,
      data: formattedData,
      totalRecords: formattedData.length,
      startDate: startDateTime,
      endDate: endDateTime,
      selectedTags: selectedTags
    };
  }

  private buildReportPipeline(startDate: string, endDate: string, tags: string[]): object[] {
    const pipeline: object[] = [];

    // Stage 1: Filter by date range
    // Time field directly document level par hai, payload ke andar nahi
    pipeline.push({
      $match: {
        Time: {
          $gte: startDate,
          $lte: endDate
        }
      }
    });

    // Stage 2: Project karo sirf required fields
    const projectFields: Record<string, any> = {
      _id: 0,
      // Date extract karo Time field se (format: "2024-05-17T10:20:00.297+05:00")
      date: {
        $substr: ['$Time', 0, 10] // "2024-05-17" nikalo
      },
      // Time extract karo (format: "10:20:00")
      time: {
        $substr: ['$Time', 11, 8] // "10:20:00" nikalo
      }
    };

    // Har tag ke liye value add karo (direct document level se)
    tags.forEach(tag => {
      projectFields[tag] = {
        $round: [
          { $ifNull: [`$${tag}`, 0] }, // Agar field nahi hai to 0
          2 // 2 decimal places tak round karo
        ]
      };
    });

    pipeline.push({ $project: projectFields });

    // Stage 3: Sort by date/time
    pipeline.push({ 
      $sort: { 
        date: 1,  // Ascending order
        time: 1 
      } 
    });

    return pipeline;
  }

  private formatReportData(rawData: any[], tags: string[]): ReportDataDto[] {
    return rawData.map(doc => {
      const formatted: ReportDataDto = {
        date: doc.date,
        time: doc.time
      };

      // Har tag ke liye cleaned name ke saath value add karo
      tags.forEach(tag => {
        const cleanedName = this.cleanMeterName(tag);
        formatted[cleanedName] = doc[tag];
      });

      return formatted;
    });
  }

  private cleanMeterName(tag: string): string {
    // Special case
    if (tag === 'Steam_Value_PT1001_Scaled_for_Pressure_Percentage_control_valve') {
      return 'PCV-1001';
    }
    
    // General cleanup: "_Scaled", "_AI", "_Total" hata do
    return tag
      .replace('_Scaled', '')
      .replace('_AI', '')
      .replace('_Total', '');
  }
}