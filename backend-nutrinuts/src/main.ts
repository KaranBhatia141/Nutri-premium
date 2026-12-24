import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: [
      'http://localhost:3000',
      'http://localhost:3001',
      'https://nutri-premium-kohl.vercel.app',
      'https://nutri-premium-admin-sigma.vercel.app',
      /^https:\/\/nutri-premium.*\.vercel\.app$/,
    ],
    credentials: true,
  });

  await app.listen(process.env.PORT ?? 4000);

  console.log(
    `Server is running on port ${process.env.PORT ?? 4000}`,
  );
}

bootstrap();