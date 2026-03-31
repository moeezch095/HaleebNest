


/**
 * DATE UTILS
 */
export class DateUtils {
  /**
   * String date ko range mein convert karo
   * MongoDB ke liye string format mein hi do
   */
  static getDateRange(startDate: string, endDate: string): { start: string, end: string } {
    // Start date - 00:00:00
    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0);
    
    // End date - 23:59:59
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);
    
    // Return ISO strings (same format as database)
    return {
      start: start.toISOString().replace('Z', '+05:00'),  // Pakistan timezone
      end: end.toISOString().replace('Z', '+05:00')
    };
  }
}