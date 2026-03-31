import { Controller, Get, Query, Param } from '@nestjs/common';
import { TrendsService } from '../services/trends.service';
import { UNIT_CONFIGS } from '../../common/utils/constantsService.utils';

// ...existing code...

// Narrowing helper so TypeScript knows unitId is a valid key of UNIT_CONFIGS
type UnitId = keyof typeof UNIT_CONFIGS;
function isUnitId(id: string | undefined): id is UnitId {
  return typeof id === 'string' && id in UNIT_CONFIGS;
}

@Controller('trends')
export class TrendsController {
  constructor(private readonly trendsService: TrendsService) {}

  /**
   * MAIN ENDPOINT - type decides realtime or historical
   */
  @Get()
  async getTrends(
    @Query('type') type: string,
    @Query('unitId') unitId: string,
    @Query('tag') tag?: string,
    @Query('start') start?: string,
    @Query('end') end?: string,
    @Query('tags') tags?: string,
  ) {
    if (!unitId) throw new Error('unitId is required');

    // Dynamic check + type narrowing
    if (!isUnitId(unitId)) throw new Error(`Invalid unitId: ${unitId}`);

    switch (type) {
      case 'realtime':
        if (!tag) throw new Error('Tag required for realtime');
        return this.trendsService.getRealTimeData(unitId, tag);

      case 'historical':
        if (!start || !end || !tags)
          throw new Error('start, end, and tags are required for historical');
        return this.trendsService.getHistoricalData(unitId, start, end, tags);

      default:
        throw new Error('Invalid type. Use "realtime" or "historical"');
    }
  }

  /**
   * GET /trends/tags - all tags
   */
  @Get('tags')
  getTags() {
    return this.trendsService.getAvailableTags();
  }

  /**
   * GET /trends/tags/:unitId - tags for specific unit
   */
  @Get('tags/:unitId')
  getUnitTags(@Param('unitId') unitId: string) {
    if (!isUnitId(unitId)) throw new Error(`Invalid unitId: ${unitId}`);
    return this.trendsService.getUnitTags(unitId);
  }

  /**
   * GET /trends/units - all available units
   */
  @Get('units')
  getUnits() {
    return this.trendsService.getAvailableUnits();
  }
}