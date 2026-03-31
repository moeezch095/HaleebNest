// src/report/report.controller.ts
import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ReportService } from '../reports/reports.service';
import { ReportRequestDto } from '../reports/dto/reports.dto';

@Controller('report')
export class ReportController {
  constructor(private readonly reportService: ReportService) {}

  /**
   * 📝 POST /report/generate
   * 
   * PHP Form se data POST hota tha, yahan bhi POST use karenge
   * 
   * Request Body:
   * {
   *   "start_date": "2024-05-17",
   *   "end_date": "2024-05-17",
   *   "selected_temperatures": ["TT1001_Scaled", "TT1002_Scaled"],
   *   "selected_pressure": ["PT1001_Scaled"]
   * }
   */
  @Post('generate')
  @HttpCode(HttpStatus.OK)
  async generateReport(@Body() reportDto: ReportRequestDto) {
    return this.reportService.generateReport(reportDto);
  }

  /**
   * 📝 POST /report/generate-table
   * 
   * Agar HTML table chahiye PHP ki tarah to yeh endpoint
   */
//   @Post('generate-table')
//   @HttpCode(HttpStatus.OK)
//   async generateReportTable(@Body() reportDto: ReportRequestDto) {
//     const report = await this.reportService.generateReport(reportDto);
    
//     // HTML table generate karo
//     let html = '<table border="1">';
//     html += '<tr><th>Date</th><th>Time</th>';
    
//     // Headers
//     report.selectedTags.forEach(tag => {
//       const meterName = tag.replace('_Scaled', '').replace('_AI', '');
//       html += `<th>${meterName}</th>`;
//     });
//     html += '</tr>';
    
//     // Data rows
//     report.data.forEach(row => {
//       html += '<tr>';
//       html += `<td>${row.date}</td>`;
//       html += `<td>${row.time}</td>`;
      
//       report.selectedTags.forEach(tag => {
//         const meterName = tag.replace('_Scaled', '').replace('_AI', '');
//         html += `<td>${row[meterName] || ''}</td>`;
//       });
      
//       html += '</tr>';
//     });
    
//     html += '</table>';
    
//     return html;
//   }
}