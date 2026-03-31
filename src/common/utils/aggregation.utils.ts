// aggregation.utils.ts
import { TAG_CONFIGS } from '../../common/utils/constantsService.utils';

export class AggregationUtils {

  /**
   * Resolve field dynamically (top-level fields only)
   */
  static resolveField(tag: string): string {
    const tagConfig = TAG_CONFIGS[tag as keyof typeof TAG_CONFIGS];

    // Special suffix tags
    if (
      tag.endsWith('_AI') ||
      tag.endsWith('_Total') ||
      tag.endsWith('_Temp_Value') ||
      tag.endsWith('_Temp_test') ||
      tag.endsWith('_Setpoint_HMI')
    ) {
      return tag;
    }

    // For boolean fields like Fault_1, Event_0, V0101 etc. - use as is
    if (tagConfig?.unit === 'boolean') {
      return tag;
    }

    // Scaled / numeric tags
    if (tagConfig?.unit && !['raw', 'total', '%'].includes(tagConfig.unit)) {
      return `${tag}_Scaled`;
    }

    // Generic fallback
    return tag;
  }

  /**
   * Check if a field in sampleDoc is numeric
   */
  static isNumericField(sampleDoc: any, tag: string): boolean {
    if (!sampleDoc) return false;
    const fieldPath = this.resolveField(tag);
    const value = sampleDoc[fieldPath];
    return typeof value === 'number';
  }

  /**
   * REAL-TIME PIPELINE
   */
  static createRealTimePipeline(tag: string, sampleDoc: any) {
    const cutoff = new Date(Date.now() - 60000);
    const fieldPath = this.resolveField(tag);

    return [
      { $match: { Time: { $gte: cutoff } } },
      { $project: { _id: 0, time: '$Time', value: `$${fieldPath}` } },
      { $match: { value: { $ne: null } } },
      { $sort: { time: 1 } }
    ];
  }

  /**
   * DAILY HISTORICAL PIPELINE - FIXED VERSION
   */
  static createHistoricalPipeline(tags: string[], start: string, end: string, sampleDocs: Record<string, any>) {
    const facetStage: any = {};

    tags.forEach(tag => {
      const sampleDoc = sampleDocs[tag];
      const fieldPath = this.resolveField(tag);
      const isNumeric = this.isNumericField(sampleDoc, tag);

      facetStage[tag] = [
        { $match: { [fieldPath]: { $ne: null } } },
        {
          $group: {
            _id: { 
              date: { $substr: ['$Time', 0, 10] } 
            },
            value: { $first: `$${fieldPath}` }, // Use $first instead of $avg for boolean
            min: isNumeric ? { $min: `$${fieldPath}` } : { $first: `$${fieldPath}` },
            max: isNumeric ? { $max: `$${fieldPath}` } : { $first: `$${fieldPath}` },
            count: { $sum: 1 }
          }
        },
        {
          $project: {
            _id: 0,
            date: '$_id.date',
            value: isNumeric ? { $round: ['$value', 2] } : '$value',
            min: isNumeric ? { $round: ['$min', 2] } : '$min',
            max: isNumeric ? { $round: ['$max', 2] } : '$max',
            count: 1
          }
        },
        { $sort: { date: 1 } }
      ];
    });

    return [
      { $match: { Time: { $gte: start, $lte: end } } },
      { $facet: facetStage }
    ];
  }

  /**
   * HOURLY HISTORICAL PIPELINE - FIXED VERSION
   */
  static createHourlyHistoricalPipeline(tags: string[], start: string, end: string, sampleDocs: Record<string, any>) {
    const facetStage: any = {};

    tags.forEach(tag => {
      const sampleDoc = sampleDocs[tag];
      const fieldPath = this.resolveField(tag);
      const isNumeric = this.isNumericField(sampleDoc, tag);

      facetStage[tag] = [
        { $match: { [fieldPath]: { $ne: null } } },
        {
          $group: {
            _id: {
              date: { $substr: ['$Time', 0, 10] },
              hour: { $substr: ['$Time', 11, 2] }
            },
            value: { $first: `$${fieldPath}` }, // Use $first for boolean
            min: isNumeric ? { $min: `$${fieldPath}` } : { $first: `$${fieldPath}` },
            max: isNumeric ? { $max: `$${fieldPath}` } : { $first: `$${fieldPath}` },
            count: { $sum: 1 }
          }
        },
        {
          $project: {
            _id: 0,
            datetime: { $concat: ['$_id.date', ' ', '$_id.hour', ':00'] },
            value: isNumeric ? { $round: ['$value', 2] } : '$value',
            min: isNumeric ? { $round: ['$min', 2] } : '$min',
            max: isNumeric ? { $round: ['$max', 2] } : '$max',
            count: 1
          }
        },
        { $sort: { datetime: 1 } }
      ];
    });

    return [
      { $match: { Time: { $gte: start, $lte: end } } },
      { $facet: facetStage }
    ];
  }
}