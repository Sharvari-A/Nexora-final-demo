import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);

  app.enableCors({
    origin: config.get('FRONTEND_URL') || true,
    credentials: true,
  });

  const port = Number(config.get('PORT')) || 3000;
  await app.listen(port);
}
bootstrap();