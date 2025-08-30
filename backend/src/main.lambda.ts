/**
 * Copyright (c) 2025 Eventful India Marketing Services, India
 * Lambda Entry Point for Taxonomy Service
 * Service: taxonomy (3201)
 */

import { configure as serverlessExpress } from '@vendia/serverless-express';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { Logger } from '@nestjs/common';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';

let cachedServer: any;

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Global pipes
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    })
  );
  
  // Global filters
  app.useGlobalFilters(new GlobalExceptionFilter());
  
  // CORS
  app.enableCors({
    origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
    credentials: true,
  });
  
  // OpenAPI documentation
  const config = new DocumentBuilder()
    .setTitle('Taxonomy Service API')
    .setDescription('Entity-specific taxonomies and categorization system')
    .setVersion('1.0.0')
    .addBearerAuth()
    .addServer('https://api.eventzr.com/v1/taxonomy', 'Production')
    .addServer('http://localhost:3201', 'Development')
    .build();
    
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);
  
  await app.init();
  return app.getHttpAdapter().getInstance();
}

export const handler = async (event: any, context: any) => {
  if (!cachedServer) {
    const server = await bootstrap();
    cachedServer = serverlessExpress({ app: server });
  }
  return cachedServer(event, context);
};

// Development server
if (process.env.NODE_ENV !== 'production') {
  bootstrap().then(app => {
    const port = process.env.PORT || 3201;
    app.listen(port, () => {
      Logger.log(`🚀 Taxonomy Service running on port ${port}`, 'Bootstrap');
      Logger.log(`📚 API Documentation: http://localhost:${port}/api/docs`, 'Bootstrap');
    });
  });
}
