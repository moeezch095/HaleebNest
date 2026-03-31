/**
 * TRENDS SERVICE
 * Real-time → Node-RED (via NodeRedLinkService)
 * Historical → MongoDB
 */

import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

import {
  UNIT_CONFIGS,
  TAG_CONFIGS,
  UnitId,
  TagName,
} from '../../common/utils/constantsService.utils';

import { DateUtils } from '../../common/utils/date.utils';
import { AggregationUtils } from '../../common/utils/aggregation.utils';
import { NodeRedLinkService } from '../../nodered/node_red_link.service';

@Injectable()
export class TrendsService implements OnModuleInit {
  // ================= REALTIME CACHE =================
  private realTimeCache: Map<string, { data: any[]; timestamp: number }> =
    new Map();

  private readonly CACHE_TTL = 1000; // 1 second

  // ================= HISTORICAL MODELS =================
  private models: Map<string, any> = new Map();

  constructor(
    @InjectConnection() private connection: Connection,
    private readonly nodeRedService: NodeRedLinkService,
  ) {}

  async onModuleInit() {
    this.initializeModels();
    this.startBackgroundRealtimeFetching();
  }

  // ====================================================
  // HISTORICAL MODEL INIT
  // ====================================================

  private initializeModels() {
    const units = Object.keys(UNIT_CONFIGS);

    units.forEach((unitId) => {
      const unit = UNIT_CONFIGS[unitId as UnitId];

      // Collection name UNIT_CONFIGS se lo
      const collectionName = unit.collection;

      console.log(`📦 Initializing model for ${unitId} with collection: ${collectionName}`);

      // Use existing schema (assuming all collections same schema)
      const model = this.connection.model(
        collectionName,
        this.connection.models['SensorData']?.schema,
        collectionName,
      );

      this.models.set(unitId, model);
    });
  }

  private getModel(unitId: UnitId): any {
    const model = this.models.get(unitId);

    if (!model) throw new Error(`Model not found for unit: ${unitId}`);

    return model;
  }

  /**
   * Dynamic collection access for historical queries
   */
  private getCollection(unitId: UnitId) {
    const model = this.getModel(unitId);
    return model.collection; // native MongoDB collection
  }

  // ====================================================
  // REALTIME (NODE-RED via Service)
  // ====================================================

  private extractTagValue(apiData: any, tag: string): number | boolean {
    if (apiData[tag] !== undefined) return apiData[tag];

    const scaledKey = `${tag}_Scaled`;
    if (apiData[scaledKey] !== undefined) return apiData[scaledKey];

    const possibleKeys = [
      tag,
      `${tag}_Scaled`,
      `${tag}_AI`,
      `${tag}_Value`,
      `${tag}_Total`,
      tag.replace('_Scaled', ''),
      tag.replace('_AI', ''),
    ];

    for (const key of possibleKeys) {
      if (apiData[key] !== undefined) return apiData[key];
    }

    const matchingKey = Object.keys(apiData).find(
      (k) => k.includes(tag) || tag.includes(k)
    );
    if (matchingKey) return apiData[matchingKey];

    return 0; // default if nothing found
  }

  async getRealTimeData(unitId: UnitId, tag: string): Promise<any[]> {
    const unit = UNIT_CONFIGS[unitId];
    if (!unit) throw new Error(`Unit not found: ${unitId}`);
    if (!unit.tags.includes(tag as TagName))
      throw new Error(`Tag ${tag} not available in unit ${unitId}`);

    const cacheKey = `${unitId}-${tag}`;
    const now = Date.now();
    const cached = this.realTimeCache.get(cacheKey);
    if (cached && now - cached.timestamp < this.CACHE_TTL) return cached.data;

    const apiData = await this.nodeRedService.fetch(unitId);
    if (!apiData) return [];

    const tagConfig = TAG_CONFIGS[tag as TagName];
    const value = this.extractTagValue(apiData, tag);

    const result = [
      {
        time: apiData.Time || new Date().toISOString(),
        value,
        tag,
        displayName: tagConfig?.displayName || tag,
        unit: tagConfig?.unit || '',
        minRange: tagConfig?.minRange,
        maxRange: tagConfig?.maxRange,
      },
    ];

    this.realTimeCache.set(cacheKey, { data: result, timestamp: now });
    return result;
  }

  private startBackgroundRealtimeFetching() {
    setInterval(async () => {
      for (const unitId of Object.keys(UNIT_CONFIGS)) {
        const unit = UNIT_CONFIGS[unitId as UnitId];
        try {
          const apiData = await this.nodeRedService.fetch(unitId);
          if (!apiData) continue;

          for (const tag of unit.tags) { // Use unit.tags instead of Object.keys(apiData)
            const tagConfig = TAG_CONFIGS[tag];
            const value = this.extractTagValue(apiData, tag);

            const result = [
              {
                time: apiData.Time || new Date().toISOString(),
                value,
                tag,
                displayName: tagConfig?.displayName || tag,
                unit: tagConfig?.unit || '',
                minRange: tagConfig?.minRange,
                maxRange: tagConfig?.maxRange,
              },
            ];

            this.realTimeCache.set(`${unitId}-${tag}`, { data: result, timestamp: Date.now() });
          }
        } catch (error) {
          // console.error(`❌ Background fetch failed for ${unitId}:`, error.message);
        }
      }
    }, 1000);
  }

  // ====================================================
  // HISTORICAL (MONGODB) - FIXED VERSION
  // ====================================================

  async getHistoricalData(
    unitId: UnitId,
    startDate: string,
    endDate: string,
    tagsString: string
  ): Promise<Record<string, any[]>> {
    console.log(`\n📜 Fetching historical data for ${unitId}`);
    
    const unit = UNIT_CONFIGS[unitId];
    if (!unit) throw new Error(`Unit not found: ${unitId}`);

    const requestedTags = tagsString.split(',').map((t) => t.trim());
    const validTags = requestedTags.filter(
      (tag) => unit.tags.includes(tag as TagName) && TAG_CONFIGS[tag as TagName]
    );
    
    if (!validTags.length) throw new Error('No valid tags provided');
    
    console.log('✅ Valid tags:', validTags);

    const { start, end } = DateUtils.getDateRange(startDate, endDate);
    console.log(`📅 Date range: ${start} to ${end}`);
    
    const collection = this.getCollection(unitId);

    // Get sample document for each tag to determine field structure
    const sampleDocs: Record<string, any> = {};
    for (const tag of validTags) {
      const sampleDoc = await collection.findOne({
        'Time': { $gte: start, $lte: end },
        [AggregationUtils.resolveField(tag)]: { $ne: null }
      });
      sampleDocs[tag] = sampleDoc;
    }

    const pipeline = AggregationUtils.createHistoricalPipeline(validTags, start, end, sampleDocs);
    console.log('🔄 Pipeline:', JSON.stringify(pipeline, null, 2));
    
    const result = await collection.aggregate(pipeline).toArray();
    console.log('📊 Raw result:', JSON.stringify(result, null, 2));
    
    const rawData = result[0] || {};

    const response: Record<string, any[]> = {};
    for (const tag of validTags) {
      const tagConfig = TAG_CONFIGS[tag as TagName];
      
      if (rawData[tag] && Array.isArray(rawData[tag]) && rawData[tag].length > 0) {
        response[tag] = rawData[tag].map((item) => ({
          date: item.date,
          value: typeof item.value === 'number' ? Number(item.value.toFixed(2)) : item.value,
          displayName: tagConfig.displayName,
          unit: tagConfig.unit,
          count: item.count || 1,
        }));
        console.log(`✅ ${tag}: ${response[tag].length} records`);
      } else {
        console.log(`⚠️ No data for ${tag}`);
        response[tag] = [];
      }
    }

    return response;
  }

  async getHourlyHistoricalData(
    unitId: UnitId,
    startDate: string,
    endDate: string,
    tagsString: string
  ): Promise<Record<string, any[]>> {
    const unit = UNIT_CONFIGS[unitId];
    if (!unit) throw new Error(`Unit not found: ${unitId}`);

    const requestedTags = tagsString.split(',').map((t) => t.trim());
    const validTags = requestedTags.filter(
      (tag) => unit.tags.includes(tag as TagName) && TAG_CONFIGS[tag as TagName]
    );
    if (!validTags.length) throw new Error('No valid tags provided');

    const { start, end } = DateUtils.getDateRange(startDate, endDate);
    const collection = this.getCollection(unitId);

    // Get sample document for each tag
    const sampleDocs: Record<string, any> = {};
    for (const tag of validTags) {
      const sampleDoc = await collection.findOne({
        'Time': { $gte: start, $lte: end },
        [AggregationUtils.resolveField(tag)]: { $ne: null }
      });
      sampleDocs[tag] = sampleDoc;
    }

    const pipeline = AggregationUtils.createHourlyHistoricalPipeline(validTags, start, end, sampleDocs);
    const result = await collection.aggregate(pipeline).toArray();
    const rawData = result[0] || {};

    const response: Record<string, any[]> = {};
    for (const tag of validTags) {
      const tagConfig = TAG_CONFIGS[tag as TagName];
      
      if (rawData[tag] && Array.isArray(rawData[tag])) {
        response[tag] = rawData[tag].map((item) => ({
          datetime: item.datetime,
          value: item.value,
          min: item.min,
          max: item.max,
          displayName: tagConfig.displayName,
          unit: tagConfig.unit,
        }));
      } else {
        response[tag] = [];
      }
    }

    return response;
  }

  // ====================================================
  // COMMON
  // ====================================================

  getAvailableUnits() {
    return Object.entries(UNIT_CONFIGS).map(([id, config]) => ({
      id,
      name: config.name,
      collection: config.collection,
      isActive: config.isActive,
      tagCount: config.tags.length,
    }));
  }

  getAvailableTags() {
    return Object.entries(TAG_CONFIGS).map(([id, config]) => ({
      id,
      displayName: config.displayName,
      unit: config.unit,
      minRange: config.minRange,
      maxRange: config.maxRange,
    }));
  }

  getUnitTags(unitId: UnitId) {
    const unit = UNIT_CONFIGS[unitId];
    if (!unit) throw new Error(`Unit not found: ${unitId}`);

    return unit.tags.map((tag) => ({
      id: tag,
      displayName: TAG_CONFIGS[tag]?.displayName || tag,
      unit: TAG_CONFIGS[tag]?.unit || '',
      minRange: TAG_CONFIGS[tag]?.minRange,
      maxRange: TAG_CONFIGS[tag]?.maxRange,
    }));
  }
}