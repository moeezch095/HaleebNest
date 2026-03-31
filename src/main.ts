import { ValidationPipe } from '@nestjs/common';

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

    // ✅ Global Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // extra fields remove ho jayein
      forbidNonWhitelisted: true, // extra fields ko reject kare
      transform: true, // automatic DTO me type convert
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
