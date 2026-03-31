/**
 * CONSTANTS UTILS
 * 
 * YAHAN DONO CHEEZEIN DYNAMIC HAIN:
 * 1. TAGS - Database documents ke mutabiq
 * 2. UNITS - Dono collections ke liye
 */

// ==================== TAGS - DYNAMIC ====================
export const TAG_CONFIGS = {
  // ===== UNIT 3 - Haleeb Collection ke Tags =====
  // Temperature sensors (Scaled values)
  TT1001: { displayName: 'TT1001', unit: '°C', minRange: 90, maxRange: 160 },
  TT1002: { displayName: 'TT1002', unit: '°C', minRange: 90, maxRange: 160 },
  TT1003: { displayName: 'TT1003', unit: '°C', minRange: 90, maxRange: 160 },
  TT1004: { displayName: 'TT1004', unit: '°C', minRange: 90, maxRange: 160 },
  TT1005: { displayName: 'TT1005', unit: '°C', minRange: 90, maxRange: 160 },
  TT1006: { displayName: 'TT1006', unit: '°C', minRange: 90, maxRange: 160 },
  TT1007: { displayName: 'TT1007', unit: '°C', minRange: 90, maxRange: 160 },
  TT1008: { displayName: 'TT1008', unit: '°C', minRange: 90, maxRange: 160 },
  TT0501: { displayName: 'TT0501', unit: '°C', minRange: 25, maxRange: 130 },
  TT0701: { displayName: 'TT0701', unit: '°C', minRange: 25, maxRange: 130 },
  TT1201: { displayName: 'TT1201', unit: '°C', minRange: 25, maxRange: 130 },
  
  // Raw/AI values
  TT0501_AI: { displayName: 'TT0501 AI', unit: 'raw', minRange: 0, maxRange: 10000 },
  TT0701_AI: { displayName: 'TT0701 AI', unit: 'raw', minRange: 0, maxRange: 10000 },
  TT1001_Total: { displayName: 'TT1001 Total', unit: 'total', minRange: 0, maxRange: 10000 },
  TT1002_Temp_Value: { displayName: 'TT1002 Raw', unit: 'raw', minRange: 0, maxRange: 100000 },
  TT1003_Temp_Value: { displayName: 'TT1003 Raw', unit: 'raw', minRange: 0, maxRange: 100000 },
  TT1004_Temp_Value: { displayName: 'TT1004 Raw', unit: 'raw', minRange: 0, maxRange: 100000 },
  TT1005_Temp_Value: { displayName: 'TT1005 Raw', unit: 'raw', minRange: 0, maxRange: 100000 },
  TT1006_Temp_Value: { displayName: 'TT1006 Raw', unit: 'raw', minRange: 0, maxRange: 100000 },
  TT1007_Temp_Value: { displayName: 'TT1007 Raw', unit: 'raw', minRange: 0, maxRange: 100000 },
  TT1008_Temp_Value: { displayName: 'TT1008 Raw', unit: 'raw', minRange: 0, maxRange: 100000 },
  TT1201_Temp_test: { displayName: 'TT1201 Raw', unit: 'raw', minRange: 0, maxRange: 100000 },
  
  // Pressure sensors
  PS2001: { displayName: 'PS2001', unit: 'bar', minRange: -1, maxRange: 10 },
  PT1001: { displayName: 'PT1001', unit: 'bar', minRange: 0, maxRange: 10 },
  Steam_Value_PT1001_Scaled_for_Pressure_Percentage_control_valve: { 
    displayName: 'Steam Value PT1001 Scaled for Pressure Percentage Control Valve', 
    unit: '%', 
    minRange: 0, 
    maxRange: 100 
  },
  
  // Level sensors
  LT0101: { displayName: 'LT0101', unit: '%', minRange: 0, maxRange: 100 },
  
  // Setpoints
  TT1001_Setpoint_HMI: { displayName: 'TT1001 Setpoint', unit: '°C', minRange: 90, maxRange: 160 },
  
  // ===== UNIT 3 - Haleeb_Prod Collection ke Tags =====
  STEP10_COUNTER: { displayName: 'Step 10 Counter', unit: 'counter', minRange: 0, maxRange: 100000 },
  MACHINE_ON_COUNTER: { displayName: 'Machine On Counter', unit: 'hours', minRange: 0, maxRange: 100000 },
  MACHINE_OFF_COUNTER: { displayName: 'Machine Off Counter', unit: 'hours', minRange: 0, maxRange: 100000 },
  Production_Setup_COUNTER: { displayName: 'Production Setup Counter', unit: 'hours', minRange: 0, maxRange: 100000 },
  STEP6_COUNTER: { displayName: 'Step 6 Counter', unit: 'hours', minRange: 0, maxRange: 100000 },
  Efficiency: { displayName: 'Efficiency', unit: '%', minRange: 0, maxRange: 100 },
  
  // ===== UNIT 1 - Original Unit ke Tags =====
  // Fault sensors (as per document)
  Fault_1: { displayName: 'Fault 1', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_2: { displayName: 'Fault 2', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_3: { displayName: 'Fault 3', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_4: { displayName: 'Fault 4', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_5: { displayName: 'Fault 5', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_6: { displayName: 'Fault 6', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_7: { displayName: 'Fault 7', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_10: { displayName: 'Fault 10', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_13: { displayName: 'Fault 13', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_14: { displayName: 'Fault 14', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_15: { displayName: 'Fault 15', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_16: { displayName: 'Fault 16', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_17: { displayName: 'Fault 17', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_18: { displayName: 'Fault 18', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_20: { displayName: 'Fault 20', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_21: { displayName: 'Fault 21', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_22: { displayName: 'Fault 22', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_23: { displayName: 'Fault 23', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_24: { displayName: 'Fault 24', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_25: { displayName: 'Fault 25', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_26: { displayName: 'Fault 26', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_27: { displayName: 'Fault 27', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_30: { displayName: 'Fault 30', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_31: { displayName: 'Fault 31', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_32: { displayName: 'Fault 32', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_35: { displayName: 'Fault 35', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_36: { displayName: 'Fault 36', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_38: { displayName: 'Fault 38', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_40: { displayName: 'Fault 40', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_41: { displayName: 'Fault 41', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_50: { displayName: 'Fault 50', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_51: { displayName: 'Fault 51', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_52: { displayName: 'Fault 52', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_53: { displayName: 'Fault 53', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_54: { displayName: 'Fault 54', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_55: { displayName: 'Fault 55', unit: 'boolean', minRange: 0, maxRange: 1 },
  Fault_56: { displayName: 'Fault 56', unit: 'boolean', minRange: 0, maxRange: 1 },
  
  // Event sensors
  Event_0: { displayName: 'Event 0', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_1: { displayName: 'Event 1', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_2: { displayName: 'Event 2', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_3: { displayName: 'Event 3', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_4: { displayName: 'Event 4', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_5: { displayName: 'Event 5', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_6: { displayName: 'Event 6', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_7: { displayName: 'Event 7', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_8: { displayName: 'Event 8', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_9: { displayName: 'Event 9', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_10: { displayName: 'Event 10', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_11: { displayName: 'Event 11', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_12: { displayName: 'Event 12', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_13: { displayName: 'Event 13', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_14: { displayName: 'Event 14', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_15: { displayName: 'Event 15', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_16: { displayName: 'Event 16', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_17: { displayName: 'Event 17', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_18: { displayName: 'Event 18', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_19: { displayName: 'Event 19', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_20: { displayName: 'Event 20', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_21: { displayName: 'Event 21', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_22: { displayName: 'Event 22', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_23: { displayName: 'Event 23', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_24: { displayName: 'Event 24', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_25: { displayName: 'Event 25', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_26: { displayName: 'Event 26', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_27: { displayName: 'Event 27', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_28: { displayName: 'Event 28', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_29: { displayName: 'Event 29', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_30: { displayName: 'Event 30', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_31: { displayName: 'Event 31', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_32: { displayName: 'Event 32', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_33: { displayName: 'Event 33', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_34: { displayName: 'Event 34', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_35: { displayName: 'Event 35', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_36: { displayName: 'Event 36', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_37: { displayName: 'Event 37', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_38: { displayName: 'Event 38', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_39: { displayName: 'Event 39', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_40: { displayName: 'Event 40', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_41: { displayName: 'Event 41', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_42: { displayName: 'Event 42', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_43: { displayName: 'Event 43', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_44: { displayName: 'Event 44', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_45: { displayName: 'Event 45', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_46: { displayName: 'Event 46', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_47: { displayName: 'Event 47', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_48: { displayName: 'Event 48', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_49: { displayName: 'Event 49', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_50: { displayName: 'Event 50', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_51: { displayName: 'Event 51', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_52: { displayName: 'Event 52', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_53: { displayName: 'Event 53', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_54: { displayName: 'Event 54', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_55: { displayName: 'Event 55', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_56: { displayName: 'Event 56', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_57: { displayName: 'Event 57', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_58: { displayName: 'Event 58', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_59: { displayName: 'Event 59', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_60: { displayName: 'Event 60', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_61: { displayName: 'Event 61', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_62: { displayName: 'Event 62', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_63: { displayName: 'Event 63', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_64: { displayName: 'Event 64', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_65: { displayName: 'Event 65', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_66: { displayName: 'Event 66', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_67: { displayName: 'Event 67', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_68: { displayName: 'Event 68', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_69: { displayName: 'Event 69', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_70: { displayName: 'Event 70', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_71: { displayName: 'Event 71', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_72: { displayName: 'Event 72', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_73: { displayName: 'Event 73', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_74: { displayName: 'Event 74', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_75: { displayName: 'Event 75', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_76: { displayName: 'Event 76', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_77: { displayName: 'Event 77', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_78: { displayName: 'Event 78', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_79: { displayName: 'Event 79', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_80: { displayName: 'Event 80', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_81: { displayName: 'Event 81', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_82: { displayName: 'Event 82', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_83: { displayName: 'Event 83', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_84: { displayName: 'Event 84', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_85: { displayName: 'Event 85', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_86: { displayName: 'Event 86', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_87: { displayName: 'Event 87', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_88: { displayName: 'Event 88', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_89: { displayName: 'Event 89', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_90: { displayName: 'Event 90', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_91: { displayName: 'Event 91', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_92: { displayName: 'Event 92', unit: 'boolean', minRange: 0, maxRange: 1 },
  Event_93: { displayName: 'Event 93', unit: 'boolean', minRange: 0, maxRange: 1 },
  
  // Valve sensors
  V0101: { displayName: 'V0101', unit: 'boolean', minRange: 0, maxRange: 1 },
  V0102: { displayName: 'V0102', unit: 'boolean', minRange: 0, maxRange: 1 },
  V0103: { displayName: 'V0103', unit: 'boolean', minRange: 0, maxRange: 1 },
  V0301: { displayName: 'V0301', unit: 'boolean', minRange: 0, maxRange: 1 },
  V0302: { displayName: 'V0302', unit: 'boolean', minRange: 0, maxRange: 1 },
  V0303: { displayName: 'V0303', unit: 'boolean', minRange: 0, maxRange: 1 },
  V0304: { displayName: 'V0304', unit: 'boolean', minRange: 0, maxRange: 1 },
  V1001: { displayName: 'V1001', unit: 'boolean', minRange: 0, maxRange: 1 },
  V1002: { displayName: 'V1002', unit: 'boolean', minRange: 0, maxRange: 1 },
  V1003: { displayName: 'V1003', unit: 'boolean', minRange: 0, maxRange: 1 },
  V1201: { displayName: 'V1201', unit: 'boolean', minRange: 0, maxRange: 1 },
  V1202: { displayName: 'V1202', unit: 'boolean', minRange: 0, maxRange: 1 },
  V1203: { displayName: 'V1203', unit: 'boolean', minRange: 0, maxRange: 1 },
  V1301A: { displayName: 'V1301A', unit: 'boolean', minRange: 0, maxRange: 1 },
  V1301B: { displayName: 'V1301B', unit: 'boolean', minRange: 0, maxRange: 1 },
  V0801: { displayName: 'V0801', unit: 'boolean', minRange: 0, maxRange: 1 },
  V0802: { displayName: 'V0802', unit: 'boolean', minRange: 0, maxRange: 1 },
  V1501: { displayName: 'V1501', unit: 'boolean', minRange: 0, maxRange: 1 },
  V1601: { displayName: 'V1601', unit: 'boolean', minRange: 0, maxRange: 1 },
  V1602: { displayName: 'V1602', unit: 'boolean', minRange: 0, maxRange: 1 },
  V1901: { displayName: 'V1901', unit: 'boolean', minRange: 0, maxRange: 1 },
  V2001: { displayName: 'V2001', unit: 'boolean', minRange: 0, maxRange: 1 },
  
  // Motor sensors
  M0301: { displayName: 'M0301', unit: 'boolean', minRange: 0, maxRange: 1 },
  M0501: { displayName: 'M0501', unit: 'boolean', minRange: 0, maxRange: 1 },
  M0804: { displayName: 'M0804', unit: 'boolean', minRange: 0, maxRange: 1 },
  M0801: { displayName: 'M0801', unit: 'boolean', minRange: 0, maxRange: 1 },
  
  // PAM sensors
  PAM1: { displayName: 'PAM1', unit: 'boolean', minRange: 0, maxRange: 1 },
  PAM2: { displayName: 'PAM2', unit: 'boolean', minRange: 0, maxRange: 1 },
  PAM3: { displayName: 'PAM3', unit: 'boolean', minRange: 0, maxRange: 1 },
  PAM4: { displayName: 'PAM4', unit: 'boolean', minRange: 0, maxRange: 1 },
  PAM5: { displayName: 'PAM5', unit: 'boolean', minRange: 0, maxRange: 1 },
  
  // Other sensors
  Hooter: { displayName: 'Hooter', unit: 'boolean', minRange: 0, maxRange: 1 },
  LALL0301: { displayName: 'LALL0301', unit: 'boolean', minRange: 0, maxRange: 1 },
  LALL0101: { displayName: 'LALL0101', unit: 'boolean', minRange: 0, maxRange: 1 },
  M0301FB: { displayName: 'M0301FB', unit: 'boolean', minRange: 0, maxRange: 1 },
  M0501FB: { displayName: 'M0501FB', unit: 'boolean', minRange: 0, maxRange: 1 },
  M0804FB: { displayName: 'M0804FB', unit: 'boolean', minRange: 0, maxRange: 1 },
  M0801FB: { displayName: 'M0801FB', unit: 'boolean', minRange: 0, maxRange: 1 },
  PS1: { displayName: 'PS1', unit: 'boolean', minRange: 0, maxRange: 1 },
  PS1301: { displayName: 'PS1301', unit: 'boolean', minRange: 0, maxRange: 1 },
  PS2001H: { displayName: 'PS2001H', unit: 'boolean', minRange: 0, maxRange: 1 },
  PS2001L: { displayName: 'PS2001L', unit: 'boolean', minRange: 0, maxRange: 1 },
  RFP1: { displayName: 'RFP1', unit: 'boolean', minRange: 0, maxRange: 1 },
  Emergency_Stop: { displayName: 'Emergency Stop', unit: 'boolean', minRange: 0, maxRange: 1 },
  
  // Metadata fields
  minutes: { displayName: 'Minutes', unit: 'time', minRange: 0, maxRange: 60 },
  UNIXtimestamp: { displayName: 'Timestamp', unit: 'unix', minRange: 0, maxRange: 9999999999 },
  CollectionId: { displayName: 'Collection ID', unit: 'id', minRange: 0, maxRange: 100 },
} as const;

export type TagName = keyof typeof TAG_CONFIGS;

// ==================== UNITS - DYNAMIC ====================
export const UNIT_CONFIGS = {
  // Unit 1 - Original Unit (Faults, Events, Valves, etc.)
  unit_1: {
    name: 'UHT Plant 1',
    collection: 'sensor_data_unit_1',  // MongoDB collection name
    // nodeRedUrl: 'http://localhost:1880/haleeb_u1',  // Node-RED endpoint
    isActive: true,
    // Saare tags jo is unit mein hain
    tags: [
      'Fault_1', 'Fault_2', 'Fault_3', 'Fault_4', 'Fault_5',
      'Fault_6', 'Fault_7', 'Fault_10', 'Fault_13', 'Fault_14',
      'Fault_15', 'Fault_16', 'Fault_17', 'Fault_18', 'Fault_20',
      'Fault_21', 'Fault_22', 'Fault_23', 'Fault_24', 'Fault_25',
      'Fault_26', 'Fault_27', 'Fault_30', 'Fault_31', 'Fault_32',
      'Fault_35', 'Fault_36', 'Fault_38', 'Fault_40', 'Fault_41',
      'Fault_50', 'Fault_51', 'Fault_52', 'Fault_53', 'Fault_54',
      'Fault_55', 'Fault_56',
      'Event_0', 'Event_1', 'Event_2', 'Event_3', 'Event_4',
      'Event_5', 'Event_6', 'Event_7', 'Event_8', 'Event_9',
      'Event_10', 'Event_11', 'Event_12', 'Event_13', 'Event_14',
      'Event_15', 'Event_16', 'Event_17', 'Event_18', 'Event_19',
      'Event_20', 'Event_21', 'Event_22', 'Event_23', 'Event_24',
      'Event_25', 'Event_26', 'Event_27', 'Event_28', 'Event_29',
      'Event_30', 'Event_31', 'Event_32', 'Event_33', 'Event_34',
      'Event_35', 'Event_36', 'Event_37', 'Event_38', 'Event_39',
      'Event_40', 'Event_41', 'Event_42', 'Event_43', 'Event_44',
      'Event_45', 'Event_46', 'Event_47', 'Event_48', 'Event_49',
      'Event_50', 'Event_51', 'Event_52', 'Event_53', 'Event_54',
      'Event_55', 'Event_56', 'Event_57', 'Event_58', 'Event_59',
      'Event_60', 'Event_61', 'Event_62', 'Event_63', 'Event_64',
      'Event_65', 'Event_66', 'Event_67', 'Event_68', 'Event_69',
      'Event_70', 'Event_71', 'Event_72', 'Event_73', 'Event_74',
      'Event_75', 'Event_76', 'Event_77', 'Event_78', 'Event_79',
      'Event_80', 'Event_81', 'Event_82', 'Event_83', 'Event_84',
      'Event_85', 'Event_86', 'Event_87', 'Event_88', 'Event_89',
      'Event_90', 'Event_91', 'Event_92', 'Event_93',
      'V0101', 'V0102', 'V0103', 'V0301', 'V0302', 'V0303', 'V0304',
      'V1001', 'V1002', 'V1003', 'V1201', 'V1202', 'V1203',
      'V1301A', 'V1301B', 'V0801', 'V0802', 'V1501', 'V1601', 'V1602',
      'V1901', 'V2001',
      'M0301', 'M0501', 'M0804', 'M0801',
      'PAM1', 'PAM2', 'PAM3', 'PAM4', 'PAM5',
      'Hooter', 'LALL0301', 'LALL0101',
      'M0301FB', 'M0501FB', 'M0804FB', 'M0801FB',
      'PS1', 'PS1301', 'PS2001H', 'PS2001L', 'RFP1', 'Emergency_Stop',
      'CollectionId', 'minutes', 'UNIXtimestamp'
    ] as TagName[],
  },
  
  // Unit 3 - Main Haleeb Collection
  unit_3: {
    name: 'UHT Plant 3 - Haleeb',
    collection: 'haleeb',  // 👈 pehla collection: haleeb
    // nodeRedUrl: 'http://localhost:1880/haleeb_u3',
    isActive: true,
    tags: [
      // Scaled values
      'TT1001', 'TT1002', 'TT1003', 'TT1004',
      'TT1005', 'TT1006', 'TT1007', 'TT1008',
      'TT0501', 'TT0701', 'TT1201',
      'LT0101', 'PS2001', 'PT1001',
      
      // AI/Raw values
      'TT0501_AI', 'TT0701_AI',
      'TT1001_Total',
      'TT1002_Temp_Value', 'TT1003_Temp_Value', 'TT1004_Temp_Value',
      'TT1005_Temp_Value', 'TT1006_Temp_Value', 'TT1007_Temp_Value',
      'TT1008_Temp_Value', 'TT1201_Temp_test',
      
      // Control values
      'PCV1001',
      'TT1001_Setpoint_HMI',
      
      // Metadata
      'minutes', 'UNIXtimestamp'
    ] as TagName[],
  },
  
  // Unit 3 Production - Haleeb_Prod Collection
  // unit_3_prod: {
  //   name: 'UHT Plant 3 - Production',
  //   collection: 'haleeb_prod',  // 👈 dusra collection: haleeb_prod
  //   nodeRedUrl: 'http://localhost:1880/haleeb_prod',
  //   isActive: true,
  //   tags: [
  //     'STEP10_COUNTER',
  //     'MACHINE_ON_COUNTER',
  //     'MACHINE_OFF_COUNTER',
  //     'Production_Setup_COUNTER',
  //     'STEP6_COUNTER',
  //     'Efficiency'
  //   ] as TagName[],
  // },
  
  // FUTURE UNIT ADD KARNA HO TO - SIRF YAHAN ADD KARO
  // unit_5: {
  //   name: 'UHT Plant 5',
  //   collection: 'sensor_data_unit_5',
  //   nodeRedUrl: 'http://localhost:1880/haleeb_u5',
  //   isActive: true,
  //   tags: [] as TagName[],
  // },
} as const;

export type UnitId = keyof typeof UNIT_CONFIGS;


















// // ==================== TAGS - DYNAMIC ====================
// // Future mein jitne chahe utne sensors add kar sakte ho
// export const TAG_CONFIGS = {
//   // Temperature sensors (Unit 3)
//   TT1001: { displayName: 'TT1001', unit: '°C', minRange: 90, maxRange: 160 },
//   TT1002: { displayName: 'TT1002', unit: '°C', minRange: 90, maxRange: 160 },
//   TT1003: { displayName: 'TT1003', unit: '°C', minRange: 90, maxRange: 160 },
//   TT1004: { displayName: 'TT1004', unit: '°C', minRange: 90, maxRange: 160 },
//   TT1005: { displayName: 'TT1005', unit: '°C', minRange: 90, maxRange: 160 },
//   TT1006: { displayName: 'TT1006', unit: '°C', minRange: 90, maxRange: 160 },
//   TT1007: { displayName: 'TT1007', unit: '°C', minRange: 90, maxRange: 160 },
//   TT1008: { displayName: 'TT1008', unit: '°C', minRange: 90, maxRange: 160 },
//   TT0501: { displayName: 'TT0501', unit: '°C', minRange: 25, maxRange: 130 },
//   TT0701: { displayName: 'TT0701', unit: '°C', minRange: 25, maxRange: 130 },
//   TT1201: { displayName: 'TT1201', unit: '°C', minRange: 25, maxRange: 130 },
//   LT0101: { displayName: 'LT0101', unit: '%', minRange: 0, maxRange: 100 },
  
//   // Fault sensors (Unit 1)
//   Fault_1: { displayName: 'Fault 1', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_2: { displayName: 'Fault 2', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_3: { displayName: 'Fault 3', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_4: { displayName: 'Fault 4', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_5: { displayName: 'Fault 5', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_6: { displayName: 'Fault 6', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_7: { displayName: 'Fault 7', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_10: { displayName: 'Fault 10', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_13: { displayName: 'Fault 13', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_14: { displayName: 'Fault 14', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_15: { displayName: 'Fault 15', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_16: { displayName: 'Fault 16', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_17: { displayName: 'Fault 17', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_18: { displayName: 'Fault 18', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_20: { displayName: 'Fault 20', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_21: { displayName: 'Fault 21', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_22: { displayName: 'Fault 22', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_23: { displayName: 'Fault 23', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_24: { displayName: 'Fault 24', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_25: { displayName: 'Fault 25', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_26: { displayName: 'Fault 26', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_27: { displayName: 'Fault 27', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_30: { displayName: 'Fault 30', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_31: { displayName: 'Fault 31', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_32: { displayName: 'Fault 32', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_35: { displayName: 'Fault 35', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_36: { displayName: 'Fault 36', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_38: { displayName: 'Fault 38', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_40: { displayName: 'Fault 40', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_41: { displayName: 'Fault 41', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_50: { displayName: 'Fault 50', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_51: { displayName: 'Fault 51', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_52: { displayName: 'Fault 52', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_53: { displayName: 'Fault 53', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_54: { displayName: 'Fault 54', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_55: { displayName: 'Fault 55', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Fault_56: { displayName: 'Fault 56', unit: 'boolean', minRange: 0, maxRange: 1 },
  
//   // Event sensors (Unit 1)
//   Event_0: { displayName: 'Event 0', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_1: { displayName: 'Event 1', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_2: { displayName: 'Event 2', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_3: { displayName: 'Event 3', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_4: { displayName: 'Event 4', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_5: { displayName: 'Event 5', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_6: { displayName: 'Event 6', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_7: { displayName: 'Event 7', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_8: { displayName: 'Event 8', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_9: { displayName: 'Event 9', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_10: { displayName: 'Event 10', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_11: { displayName: 'Event 11', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_12: { displayName: 'Event 12', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_13: { displayName: 'Event 13', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_14: { displayName: 'Event 14', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_15: { displayName: 'Event 15', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_16: { displayName: 'Event 16', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_17: { displayName: 'Event 17', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_18: { displayName: 'Event 18', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_19: { displayName: 'Event 19', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_20: { displayName: 'Event 20', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_21: { displayName: 'Event 21', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_22: { displayName: 'Event 22', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_23: { displayName: 'Event 23', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_24: { displayName: 'Event 24', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_25: { displayName: 'Event 25', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_26: { displayName: 'Event 26', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_27: { displayName: 'Event 27', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_28: { displayName: 'Event 28', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_29: { displayName: 'Event 29', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_30: { displayName: 'Event 30', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_31: { displayName: 'Event 31', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_32: { displayName: 'Event 32', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_33: { displayName: 'Event 33', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_34: { displayName: 'Event 34', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_35: { displayName: 'Event 35', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_36: { displayName: 'Event 36', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_37: { displayName: 'Event 37', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_38: { displayName: 'Event 38', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_39: { displayName: 'Event 39', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_40: { displayName: 'Event 40', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_41: { displayName: 'Event 41', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_42: { displayName: 'Event 42', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_43: { displayName: 'Event 43', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_44: { displayName: 'Event 44', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_45: { displayName: 'Event 45', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_46: { displayName: 'Event 46', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_47: { displayName: 'Event 47', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_48: { displayName: 'Event 48', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_49: { displayName: 'Event 49', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_50: { displayName: 'Event 50', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_51: { displayName: 'Event 51', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_52: { displayName: 'Event 52', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_53: { displayName: 'Event 53', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_54: { displayName: 'Event 54', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_55: { displayName: 'Event 55', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_56: { displayName: 'Event 56', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_57: { displayName: 'Event 57', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_58: { displayName: 'Event 58', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_59: { displayName: 'Event 59', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_60: { displayName: 'Event 60', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_61: { displayName: 'Event 61', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_62: { displayName: 'Event 62', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_63: { displayName: 'Event 63', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_64: { displayName: 'Event 64', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_65: { displayName: 'Event 65', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_66: { displayName: 'Event 66', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_67: { displayName: 'Event 67', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_68: { displayName: 'Event 68', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_69: { displayName: 'Event 69', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_70: { displayName: 'Event 70', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_71: { displayName: 'Event 71', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_72: { displayName: 'Event 72', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_73: { displayName: 'Event 73', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_74: { displayName: 'Event 74', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_75: { displayName: 'Event 75', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_76: { displayName: 'Event 76', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_77: { displayName: 'Event 77', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_78: { displayName: 'Event 78', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_79: { displayName: 'Event 79', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_80: { displayName: 'Event 80', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_81: { displayName: 'Event 81', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_82: { displayName: 'Event 82', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_83: { displayName: 'Event 83', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_84: { displayName: 'Event 84', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_85: { displayName: 'Event 85', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_86: { displayName: 'Event 86', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_87: { displayName: 'Event 87', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_88: { displayName: 'Event 88', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_89: { displayName: 'Event 89', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_90: { displayName: 'Event 90', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_91: { displayName: 'Event 91', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_92: { displayName: 'Event 92', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Event_93: { displayName: 'Event 93', unit: 'boolean', minRange: 0, maxRange: 1 },
  
//   // Valve sensors (Unit 1)
//   V0101: { displayName: 'V0101', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V0102: { displayName: 'V0102', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V0103: { displayName: 'V0103', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V0301: { displayName: 'V0301', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V0302: { displayName: 'V0302', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V0303: { displayName: 'V0303', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V0304: { displayName: 'V0304', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V1001: { displayName: 'V1001', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V1002: { displayName: 'V1002', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V1003: { displayName: 'V1003', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V1201: { displayName: 'V1201', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V1202: { displayName: 'V1202', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V1203: { displayName: 'V1203', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V1301A: { displayName: 'V1301A', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V1301B: { displayName: 'V1301B', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V0801: { displayName: 'V0801', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V0802: { displayName: 'V0802', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V1501: { displayName: 'V1501', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V1601: { displayName: 'V1601', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V1602: { displayName: 'V1602', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V1901: { displayName: 'V1901', unit: 'boolean', minRange: 0, maxRange: 1 },
//   V2001: { displayName: 'V2001', unit: 'boolean', minRange: 0, maxRange: 1 },
  
//   // Motor sensors (Unit 1)
//   M0301: { displayName: 'M0301', unit: 'boolean', minRange: 0, maxRange: 1 },
//   M0501: { displayName: 'M0501', unit: 'boolean', minRange: 0, maxRange: 1 },
//   M0804: { displayName: 'M0804', unit: 'boolean', minRange: 0, maxRange: 1 },
//   M0801: { displayName: 'M0801', unit: 'boolean', minRange: 0, maxRange: 1 },
  
//   // PAM sensors (Unit 1)
//   PAM1: { displayName: 'PAM1', unit: 'boolean', minRange: 0, maxRange: 1 },
//   PAM2: { displayName: 'PAM2', unit: 'boolean', minRange: 0, maxRange: 1 },
//   PAM3: { displayName: 'PAM3', unit: 'boolean', minRange: 0, maxRange: 1 },
//   PAM4: { displayName: 'PAM4', unit: 'boolean', minRange: 0, maxRange: 1 },
//   PAM5: { displayName: 'PAM5', unit: 'boolean', minRange: 0, maxRange: 1 },
  
//   // Other sensors (Unit 1)
//   Hooter: { displayName: 'Hooter', unit: 'boolean', minRange: 0, maxRange: 1 },
//   LALL0301: { displayName: 'LALL0301', unit: 'boolean', minRange: 0, maxRange: 1 },
//   LALL0101: { displayName: 'LALL0101', unit: 'boolean', minRange: 0, maxRange: 1 },
//   M0301FB: { displayName: 'M0301FB', unit: 'boolean', minRange: 0, maxRange: 1 },
//   M0501FB: { displayName: 'M0501FB', unit: 'boolean', minRange: 0, maxRange: 1 },
//   M0804FB: { displayName: 'M0804FB', unit: 'boolean', minRange: 0, maxRange: 1 },
//   M0801FB: { displayName: 'M0801FB', unit: 'boolean', minRange: 0, maxRange: 1 },
//   PS1: { displayName: 'PS1', unit: 'boolean', minRange: 0, maxRange: 1 },
//   PS1301: { displayName: 'PS1301', unit: 'boolean', minRange: 0, maxRange: 1 },
//   PS2001H: { displayName: 'PS2001H', unit: 'boolean', minRange: 0, maxRange: 1 },
//   PS2001L: { displayName: 'PS2001L', unit: 'boolean', minRange: 0, maxRange: 1 },
//   RFP1: { displayName: 'RFP1', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Emergency_Stop: { displayName: 'Emergency Stop', unit: 'boolean', minRange: 0, maxRange: 1 },
  
//   // Unit 3 specific sensors
//   Current_Step: { displayName: 'Current Step', unit: 'number', minRange: 0, maxRange: 100 },
//   Control_Switch: { displayName: 'Control Switch', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Homo_Pulse: { displayName: 'Homo Pulse', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Homo_Knob_Zero: { displayName: 'Homo Knob Zero', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Lubrication_Oil_Flow: { displayName: 'Lubrication Oil Flow', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Homo_Pressure_Protection: { displayName: 'Homo Pressure Protection', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Homo_Drive_Overload: { displayName: 'Homo Drive Overload', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Coupling_Bend_Position1: { displayName: 'Coupling Bend Position 1', unit: 'boolean', minRange: 0, maxRange: 1 },
//   Coupling_Bend_Position2: { displayName: 'Coupling Bend Position 2', unit: 'boolean', minRange: 0, maxRange: 1 },
  
//   // Raw values (Unit 3)
//   TT0501_Raw: { displayName: 'TT0501 Raw', unit: 'raw', minRange: 0, maxRange: 10000 },
//   TT0701_Raw: { displayName: 'TT0701 Raw', unit: 'raw', minRange: 0, maxRange: 10000 },
//   TT1001_Raw: { displayName: 'TT1001 Raw', unit: 'raw', minRange: 0, maxRange: 10000 },
//   TT1201_Raw: { displayName: 'TT1201 Raw', unit: 'raw', minRange: 0, maxRange: 10000 },
//   Steam_Pressure_Raw: { displayName: 'Steam Pressure Raw', unit: 'raw', minRange: 0, maxRange: 10000 },
//   Homo_1st_Stage_Pressure_Raw: { displayName: 'Homo 1st Stage Pressure Raw', unit: 'raw', minRange: 0, maxRange: 10000 },
//   Homo_2nd_Stage_Pressure_Raw: { displayName: 'Homo 2nd Stage Pressure Raw', unit: 'raw', minRange: 0, maxRange: 10000 },
//   LIC0101_Raw: { displayName: 'LIC0101 Raw', unit: 'raw', minRange: 0, maxRange: 10000 },
//   Steam_Valve_Raw: { displayName: 'Steam Valve Raw', unit: 'raw', minRange: 0, maxRange: 10000 },
//   Product_Valve_Raw: { displayName: 'Product Valve Raw', unit: 'raw', minRange: 0, maxRange: 10000 },
//   Homo_VFD_Raw: { displayName: 'Homo VFD Raw', unit: 'raw', minRange: 0, maxRange: 10000 },
//   Metering_VFD_Raw: { displayName: 'Metering VFD Raw', unit: 'raw', minRange: 0, maxRange: 10000 },
  
//   // PID parameters (Unit 3)
//   Temperature_P: { displayName: 'Temperature P', unit: 'number', minRange: 0, maxRange: 100 },
//   Temperature_I: { displayName: 'Temperature I', unit: 'number', minRange: 0, maxRange: 100 },
//   Temperature_D: { displayName: 'Temperature D', unit: 'number', minRange: 0, maxRange: 10 },
//   Pressure_P: { displayName: 'Pressure P', unit: 'number', minRange: 0, maxRange: 100 },
//   Pressure_I: { displayName: 'Pressure I', unit: 'number', minRange: 0, maxRange: 100 },
//   Pressure_D: { displayName: 'Pressure D', unit: 'number', minRange: 0, maxRange: 10 },
//   Level_P: { displayName: 'Level P', unit: 'number', minRange: 0, maxRange: 100 },
//   Level_I: { displayName: 'Level I', unit: 'number', minRange: 0, maxRange: 100 },
//   Level_D: { displayName: 'Level D', unit: 'number', minRange: 0, maxRange: 10 },
  
//   // FUTURE SENSOR ADD KARNA HO TO - SIRF YAHAN ADD KARO
//   // PT2001: { displayName: 'PT2001', unit: 'bar', minRange: 0, maxRange: 10 },
//   // FT1001: { displayName: 'FT1001', unit: 'L/min', minRange: 0, maxRange: 1000 },
// } as const;

// export type TagName = keyof typeof TAG_CONFIGS;

// // ==================== UNITS - DYNAMIC ====================
// // Future mein jitne chahe utne units add kar sakte ho
// export const UNIT_CONFIGS = {
//   unit_1: {
//     name: 'UHT Plant 1',
//     collection: 'sensor_data_unit_1',  // MongoDB collection name
//     isActive: true,
//     // Is unit mein kaunse tags hain?
//     tags: [
//       'Fault_1', 'Fault_2', 'Fault_3', 'Fault_4', 'Fault_5',
//       'Fault_6', 'Fault_7', 'Fault_10', 'Fault_13', 'Fault_14',
//       'Fault_15', 'Fault_16', 'Fault_17', 'Fault_18', 'Fault_20',
//       'Fault_21', 'Fault_22', 'Fault_23', 'Fault_24', 'Fault_25',
//       'Fault_26', 'Fault_27', 'Fault_30', 'Fault_31', 'Fault_32',
//       'Fault_35', 'Fault_36', 'Fault_38', 'Fault_40', 'Fault_41',
//       'Fault_50', 'Fault_51', 'Fault_52', 'Fault_53', 'Fault_54',
//       'Fault_55', 'Fault_56',
//       'Event_0', 'Event_1', 'Event_2', 'Event_3', 'Event_4',
//       'Event_5', 'Event_6', 'Event_7', 'Event_8', 'Event_9',
//       'Event_10', 'Event_11', 'Event_12', 'Event_13', 'Event_14',
//       'Event_15', 'Event_16', 'Event_17', 'Event_18', 'Event_19',
//       'Event_20', 'Event_21', 'Event_22', 'Event_23', 'Event_24',
//       'Event_25', 'Event_26', 'Event_27', 'Event_28', 'Event_29',
//       'Event_30', 'Event_31', 'Event_32', 'Event_33', 'Event_34',
//       'Event_35', 'Event_36', 'Event_37', 'Event_38', 'Event_39',
//       'Event_40', 'Event_41', 'Event_42', 'Event_43', 'Event_44',
//       'Event_45', 'Event_46', 'Event_47', 'Event_48', 'Event_49',
//       'Event_50', 'Event_51', 'Event_52', 'Event_53', 'Event_54',
//       'Event_55', 'Event_56', 'Event_57', 'Event_58', 'Event_59',
//       'Event_60', 'Event_61', 'Event_62', 'Event_63', 'Event_64',
//       'Event_65', 'Event_66', 'Event_67', 'Event_68', 'Event_69',
//       'Event_70', 'Event_71', 'Event_72', 'Event_73', 'Event_74',
//       'Event_75', 'Event_76', 'Event_77', 'Event_78', 'Event_79',
//       'Event_80', 'Event_81', 'Event_82', 'Event_83', 'Event_84',
//       'Event_85', 'Event_86', 'Event_87', 'Event_88', 'Event_89',
//       'Event_90', 'Event_91', 'Event_92', 'Event_93',
//       'V0101', 'V0102', 'V0103', 'V0301', 'V0302', 'V0303', 'V0304',
//       'V1001', 'V1002', 'V1003', 'V1201', 'V1202', 'V1203',
//       'V1301A', 'V1301B', 'V0801', 'V0802', 'V1501', 'V1601', 'V1602',
//       'V1901', 'V2001',
//       'M0301', 'M0501', 'M0804', 'M0801',
//       'PAM1', 'PAM2', 'PAM3', 'PAM4', 'PAM5',
//       'Hooter', 'LALL0301', 'LALL0101',
//       'M0301FB', 'M0501FB', 'M0804FB', 'M0801FB',
//       'PS1', 'PS1301', 'PS2001H', 'PS2001L', 'RFP1', 'Emergency_Stop'
//     ] as TagName[],
//   },
//   unit_3: {
//     name: 'UHT Plant 3',
//     collection: 'sensor_data_unit_3',
//     isActive: true,
//     tags: [
//       'TT1001', 'TT1002', 'TT1003', 'TT1004', 'TT1005',
//       'TT1006', 'TT1007', 'TT1008', 'TT0501', 'TT0701',
//       'TT1201', 'LT0101', 
//       // 'Current_Step', 'Control_Switch',
//       // 'Homo_Pulse', 'Homo_Knob_Zero', 'Lubrication_Oil_Flow',
//       // 'Homo_Pressure_Protection', 'Homo_Drive_Overload',
//       // 'Coupling_Bend_Position1', 'Coupling_Bend_Position2',
//       // 'TT0501_Raw', 'TT0701_Raw', 'TT1001_Raw', 'TT1201_Raw',
//       // 'Steam_Pressure_Raw', 'Homo_1st_Stage_Pressure_Raw',
//       // 'Homo_2nd_Stage_Pressure_Raw', 'LIC0101_Raw',
//       // 'Steam_Valve_Raw', 'Product_Valve_Raw',
//       // 'Homo_VFD_Raw', 'Metering_VFD_Raw',
//       // 'Temperature_P', 'Temperature_I', 'Temperature_D',
//       // 'Pressure_P', 'Pressure_I', 'Pressure_D',
//       // 'Level_P', 'Level_I', 'Level_D'
//     ] as TagName[],
//   },
  
//   // FUTURE UNIT ADD KARNA HO TO - SIRF YAHAN ADD KARO
//   // unit_5: {
//   //   name: 'UHT Plant 5',
//   //   collection: 'sensor_data_unit_5',
//   //   isActive: true,
//   //   tags: [
//   //     'TT1001', 'TT1002', 'TT1003', 'TT1004', 'TT1005',
//   //     'TT1006', 'TT1007', 'TT1008', 'TT0501', 'TT0701',
//   //     'TT1201', 'LT0101', 'PT2001'  // Naye sensor bhi yahan add kar sakte ho
//   //   ] as TagName[],
//   // },
// } as const;

// export type UnitId = keyof typeof UNIT_CONFIGS;



