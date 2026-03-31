  // /**
  //  * TRENDS MODULE
  //  * 
  //  * Saare components ko ek saath jodta hai
  //  */
  // import { Module } from '@nestjs/common';
  // import { MongooseModule } from '@nestjs/mongoose';
  // import { TrendsController } from './controllers/trends.controller';
  // import { TrendsService } from './services/trends.service';
  // import { SensorData, SensorDataSchema } from '../common/database/mongo/schema/sensor-data.schema';

  // @Module({
  //   imports: [
  //     MongooseModule.forFeature([
  //       { name: SensorData.name, schema: SensorDataSchema }
  //     ])
  //   ],
  //   controllers: [TrendsController],
  //   providers: [TrendsService],
  //   exports: [TrendsService]
  // })
  // export class TrendsModule {}

  /**
   * TRENDS MODULE
   * 
   * Saare components ko ek saath jodta hai
   */
  import { Module } from '@nestjs/common';
  import { MongooseModule } from '@nestjs/mongoose';
  import { HttpModule } from '@nestjs/axios'; // ✅ Add this
  import { TrendsController } from './controllers/trends.controller';
  import { TrendsService } from './services/trends.service';
  import { SensorData, SensorDataSchema } from '../common/database/mongo/schema/sensor-data.schema';
  import { NodeRedLinkModule } from '../nodered/node_red_link.module';
  @Module({
    imports: [
      MongooseModule.forFeature([
        { name: SensorData.name, schema: SensorDataSchema }
      ]),
      HttpModule, // ✅ Add HttpModule here
      NodeRedLinkModule,  // <-- NodeRedService ab available hoga
    ],
    controllers: [TrendsController],
    providers: [TrendsService,],
    exports: [TrendsService]
  })
  export class TrendsModule {}