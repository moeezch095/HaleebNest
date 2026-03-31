// /* eslint-disable @typescript-eslint/no-unsafe-argument */
// /* eslint-disable @typescript-eslint/no-unsafe-assignment */
// /* eslint-disable @typescript-eslint/no-unsafe-call */
// /* eslint-disable @typescript-eslint/no-unsafe-member-access */
// /* eslint-disable @typescript-eslint/no-unsafe-return */
// import { Controller, Get, HttpException, Query } from '@nestjs/common';
// import { NodeRedLinkService } from './node_red_link.service';
// import { ConstantsService } from '../common/utils/constantsService.utils';

// @Controller('nodered')
// export class NodeRedLinkController {
//   constructor(
//     private readonly nodeRedLinkService: NodeRedLinkService,
//     private readonly constantsService: ConstantsService
//   ) {}

//   /**
//    * GET /nodered/data?unitId=unit_1
//    * unitId ko query se dynamically pass kare
//    */
//   @Get('haleeb')
//   async getNodeRedData(@Query('unitId') unitId: string) {
//     if (!unitId) throw new HttpException('unitId query is required', 400);

//     // Wait for constants service to be ready
//     if (!this.constantsService.isServiceReady()) {
//       await new Promise(resolve => setTimeout(resolve, 1000));
//     }

//     // Get all unit configs
//     const units = this.constantsService.getAllUnitConfigs();
    
//     // Check if unit exists (collection name matches)
//     const unitExists = Object.keys(units).some(
//       collectionName => collectionName === unitId || 
//       collectionName.includes(unitId) || 
//       unitId.includes(collectionName)
//     );

//     if (!unitExists) {
//       throw new HttpException(`Invalid unitId: ${unitId}`, 400);
//     }

//     // Find the matching collection
//     const collectionName = Object.keys(units).find(
//       c => c === unitId || c.includes(unitId) || unitId.includes(c)
//     ) || unitId;

//     // Service ka fetch method call karo aur collection name pass karo
//     return await this.nodeRedLinkService.fetch(collectionName);
//   }

//   /**
//    * GET /nodered/units
//    * Get all available units
//    */
//   @Get('units')
//   async getUnits() {
//     const units = this.constantsService.getAllUnitConfigs();
//     return Object.entries(units).map(([collectionName, config]) => ({
//       id: collectionName,
//       name: config.name,
//       type: config.type,
//       tagCount: config.tags.length
//     }));
//   }

//   /**
//    * GET /nodered/tags?collection=collection_name
//    * Get tags for specific collection
//    */
//   @Get('tags')
//   async getTags(@Query('collection') collectionName: string) {
//     if (!collectionName) {
//       // Return all tags if no collection specified
//       return this.constantsService.getAllTagConfigs();
//     }

//     const tags = this.constantsService.getTagsForUnit(collectionName);
//     return tags.map(tag => ({
//       id: tag,
//       config: this.constantsService.getTagConfig(tag)
//     }));
//   }
// }














/* eslint-disable @typescript-eslint/no-unsafe-argument */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Controller, Get, HttpException, Query } from '@nestjs/common';
import { NodeRedLinkService } from './node_red_link.service';
import { UNIT_CONFIGS } from '../common/utils/constantsService.utils';

@Controller('nodered')
export class NodeRedLinkController {
  constructor(private readonly nodeRedLinkService: NodeRedLinkService) {}

  /**
   * GET /nodered/data?unitId=unit_1
   * unitId ko query se dynamically pass kare
   */
  @Get('haleeb')
  async getNodeRedData(@Query('unitId') unitId: string) {
    if (!unitId) throw new HttpException('unitId query is required', 400);

    // Dynamic check: unitId must exist in UNIT_CONFIGS
    if (!UNIT_CONFIGS[unitId]) {
      throw new HttpException(`Invalid unitId: ${unitId}`, 400);
    }

    // Service ka fetch method call karo aur unitId pass karo
    return await this.nodeRedLinkService.fetch(unitId);
  }
}