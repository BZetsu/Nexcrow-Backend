import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import passport from 'passport';
import session from 'express-session';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { HttpExceptionFilter } from './common/filter/error.filter';
import { loggerConfig } from './common/utils/logger.util';
import { NestFactory } from '@nestjs/core';
import { TransformInterceptor } from './common/interceptors/transform.intrerceptor';
import { ValidationPipe } from '@nestjs/common';
import * as express from 'express';
// import './common/utils/ping.util';

//self ping

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: loggerConfig,
  });

  const config = app.get(ConfigService);

  app.enableCors({
    origin: [
      'http://localhost:3000',
      'http://localhost:3001', 
      'https://viewer.nexcrow.io',
      'https://www.nexcrow.io',
      'https://nexus-admin-app.vercel.app',
      'https://nexus-escrow.onrender.com',
    ],
    credentials: true,
  });

  app.use(
    session({
      secret: 'your-secret-key',
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        secure: false,
        maxAge: 3600000,
      },
    }),
  );

  app.use(passport.initialize());
  app.use(passport.session());

  app.setGlobalPrefix(config.get('app.apiPrefix'), {
    exclude: ['/'],
  });
  
  // Security: Mitigate qs DoS vulnerability by limiting request body and URL size
  app.use(express.json({ limit: '1mb' })); // Limit JSON payload size
  app.use(express.urlencoded({ 
    extended: true, 
    limit: '1mb',
    parameterLimit: 100 // Limit number of parameters to prevent qs DoS
  }));
  
  app.use(helmet());
  app.use(cookieParser());
  app.useGlobalPipes(new ValidationPipe({ transform: true, whitelist: true }));
  app.useGlobalFilters(new HttpExceptionFilter());
  app.useGlobalInterceptors(new TransformInterceptor());

  // setupSwagger(app);

  await app.listen(config.get('app.port'));
  console.log(`App listening on port ${config.get('app.port')}`);
}

bootstrap();
