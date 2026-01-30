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
import { APP_GUARD } from '@nestjs/core';
import { MailModule } from './mail/mail.module';
import { MongooseModule } from '@nestjs/mongoose';
import { NexusUserModule } from './nexus-user/nexus-user.module';
import { NotificationModule } from './notification/notification.module';
import { paginatePlugin, searchPlugin } from './common/db-plugins';
import { ScheduleModule } from '@nestjs/schedule';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { UserModule } from './user/user.module';
import {
  appConfig,
  cloudinaryConfig,
  databaseConfig,
  mailConfig,
} from './common/configs/constants';
import redisConfig from './common/configs/redis.config';
import { UpstashCacheService } from './common/providers/upstash-cache.service';
import { SignatureModule } from './signature/signature.module';
import { Escrow, escrowSchema } from './escrow/escrow.schema';
import { NexusUser, nexusUserSchema } from './nexus-user/nexus-user.schema';

// import { CacheInterceptor, CacheModule } from '@nestjs/cache-manager';
// import { APP_INTERCEPTOR } from '@nestjs/core';

@Module({
  imports: [
    // CacheModule.register({
    //   isGlobal: true,
    //   ttl: 1 * 60 * 60, // 12 hours
    // }),
    // Security: Rate limiting to prevent DoS attacks (including qs vulnerability mitigation)
    ThrottlerModule.forRoot([{
      ttl: 60000, // Time window: 60 seconds
      limit: 100, // Max 100 requests per minute per IP
    }]),
    CommonModule,
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
      load: [appConfig, databaseConfig, mailConfig, cloudinaryConfig, redisConfig],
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
    // Import model schemas for platform stats
    MongooseModule.forFeature([
      { name: Escrow.name, schema: escrowSchema },
      { name: NexusUser.name, schema: nexusUserSchema },
    ]),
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
    UpstashCacheService,
    // {
    //   provide: APP_INTERCEPTOR,
    //   useClass: CacheInterceptor,
    // },
    CronService,
    // Security: Apply rate limiting globally to all routes
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}
