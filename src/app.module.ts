import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PrivellegesModule } from './privelleges/privelleges.module';
import { UsersService } from './users/users.service';
import { RolesModule } from './roles/roles.module';
import { TrendsModule } from './trends/trends.module';
import { NodeRedLinkModule } from './nodered/node_red_link.module';
import { ReportsModule } from './reports/reports.module';

@Module({
  imports: [ ConfigModule.forRoot({
      isGlobal: true,
    }),



      // MongoDB Connection
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => ({
        uri: config.get<string>('MONGO_URI'),
      }),

  }),


        // MySQL Connection
    // TypeOrmModule.forRootAsync({
    //   inject: [ConfigService],
    //   useFactory: async (config: ConfigService) => ({
    //     type: 'mysql',
    //     host: config.get('DB_HOST'),
    //     port: Number(config.get('DB_PORT')),
    //     username: config.get('DB_USER'),
    //     password: config.get('DB_PASS'),
    //     database: config.get('DB_NAME'),
    //     autoLoadEntities: true,
    //     synchronize: true, // production me false kar dena
    //     logging: true, 
    //   }),
    // }),
    
  

    UsersModule,

    AuthModule,

    PrivellegesModule,

    RolesModule,

    TrendsModule,
    NodeRedLinkModule,
    ReportsModule
  ],
  controllers: [AppController],
  providers: [AppService, UsersService],
})
export class AppModule {}
