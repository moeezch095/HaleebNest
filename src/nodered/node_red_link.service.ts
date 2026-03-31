import { Injectable, HttpException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class NodeRedLinkService {
  constructor(private readonly httpService: HttpService) {}

  /**
   * Node-RED se data fetch karta hai
   * URL ko env se fetch kare
   */
  async fetch(unitId: string): Promise<any> {
    const urls = {
      unit_1: process.env.NODERED_URL_UNIT1 || '',
      unit_3: process.env.NODERED_URL_UNIT3 || '',
    };

    const url = urls[unitId];
    if (!url) throw new HttpException(`Node-RED URL not configured for ${unitId}`, 500);

    try {
      const response = await firstValueFrom(this.httpService.get(url));
      return response.data;
    } catch {
      throw new HttpException(`Cannot fetch Node-RED data for ${unitId}`, 500);
    }
  }
}