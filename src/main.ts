import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = new DocumentBuilder()
    .setTitle('Admin API')                     // ✅ Title
    .setDescription('API for managing admins') // ✅ Description
    .setVersion('1.0')                         // ✅ Version
    .addTag('Admin')                         
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);  
  await app.listen(4000);
}
bootstrap();
