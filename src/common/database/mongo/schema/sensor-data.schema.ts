/**
 * SENSOR DATA SCHEMA
 * 
 * Bilkul generic - koi bhi field aa sakti hai
 */
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true, strict: false }) // strict: false means any field allowed
export class SensorData extends Document {
  @Prop({ type: String })
  Time?: string;

  @Prop({ type: Number })
  CollectionId?: number;

  @Prop({ type: String })
  topic?: string;

  @Prop({ type: Object })
  payload?: any; // Payload bhi dynamic

  @Prop()
  qos?: number;

  @Prop()
  retain?: boolean;

  @Prop()
  _msgid?: string;

  // Koi bhi field aa sakti hai - no predefined fields
  [key: string]: any;
}

export const SensorDataSchema = SchemaFactory.createForClass(SensorData);

// Sirf Time par index - queries fast
SensorDataSchema.index({ Time: -1 });
// Payload.Time par bhi index agar ho to
SensorDataSchema.index({ 'payload.Time': -1 });















// /**
//  * SENSOR DATA SCHEMA
//  * 
//  * Yeh batata hai ke MongoDB mein data kaise store hoga
//  * [key: string]: any use kiya - koi bhi naya tag automatically handle ho jayega
//  */
// import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
// import { Document } from 'mongoose';

// @Schema({ timestamps: true })
// export class SensorData extends Document {
//   @Prop({ type: String, required: true })
//   Time: string;  // "2026-02-23T12:32:18.070+05:00"

//   @Prop({ type: Number })
//   CollectionId?: number;

//   // Ye sab fields optional hain - koi bhi missing ho sakta hai
//   // Unit 1 ke fields
//   @Prop()
//   Fault_1?: boolean;
//   @Prop()
//   Fault_2?: boolean;
//   // ... aur bhi faults

//   // Unit 3 ke fields
//   @Prop()
//   TT1001?: number;
//   @Prop()
//   TT0501?: number;
//   @Prop()
//   Current_Step?: number;

//   // IMPORTANT: Future ke naye tags ke liye
//   // Koi bhi naya field automatically yahan aa jayega
//   [key: string]: any;
// }

// export const SensorDataSchema = SchemaFactory.createForClass(SensorData);

// // Sirf Time par index - fast queries ke liye
// SensorDataSchema.index({ Time: -1 });