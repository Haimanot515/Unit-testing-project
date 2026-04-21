import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import helmet from 'helmet';

import { ConfigService } from '@nestjs/config';

import { ValidationPipe } from './common/pipes/validation.pipe';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //  Get ConfigService from Nest DI container
  const configService = app.get(ConfigService);

  app.enableCors();
  app.use(helmet());

  app.useGlobalPipes(ValidationPipe);
  app.useGlobalInterceptors(new ResponseInterceptor());
  app.useGlobalFilters(new HttpExceptionFilter());

  //  No process.env anymore
  const port = configService.get<number>('PORT') || 3000;

  await app.listen(port);
}
bootstrap();