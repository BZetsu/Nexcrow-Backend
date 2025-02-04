import mongooseAutoPopulate from 'mongoose-autopopulate';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { BucketModule } from './bucket/bucket.module';
import { CommonModule } from './common/common.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { CronService } from './common/providers/cron.service';
import { EscrowModule } from './escrow/escrow.module';
import { Logger, Module } from '@nestjs/common';
import { MailModule } from './mail/mail.module';
import { MongooseModule } from '@nestjs/mongoose';
import { NexusUserModule } from './nexus-user/nexus-user.module';
import { NotificationModule } from './notification/notification.module';
import { paginatePlugin, searchPlugin } from './common/db-plugins';
import { ScheduleModule } from '@nestjs/schedule';
import { UserModule } from './user/user.module';
import {
  appConfig,
  cloudinaryConfig,
  databaseConfig,
  mailConfig,
} from './common/configs/constants';
import { SignatureModule } from './signature/signature.module';

// import { CacheInterceptor, CacheModule } from '@nestjs/cache-manager';
// import { APP_INTERCEPTOR } from '@nestjs/core';

@Module({
  imports: [
    // CacheModule.register({
    //   isGlobal: true,
    //   ttl: 1 * 60 * 60, // 12 hours
    // }),
    CommonModule,
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
      load: [appConfig, databaseConfig, mailConfig, cloudinaryConfig],
    }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('db.url'),
        connectionFactory: (connection) => {
          connection.plugin(mongooseAutoPopulate);
          connection.plugin(paginatePlugin);
          connection.plugin(searchPlugin);
          Logger.log('Database connected successfully');
          return connection;
        },
      }),
    }),
    AuthModule,
    MailModule,
    UserModule,
    BucketModule,
    EscrowModule,
    NexusUserModule,
    ScheduleModule.forRoot(),
    NotificationModule,
    SignatureModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    // {
    //   provide: APP_INTERCEPTOR,
    //   useClass: CacheInterceptor,
    // },
    CronService,
  ],
})
export class AppModule {}
