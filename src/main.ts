import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { AuthMiddleware } from './middlewares/auth.middleware';
import { getDB, initDB } from './helpers/database.helper';
import { DataSource } from 'typeorm';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  // app.use(AuthMiddleware);

  connections.set('saxodb', await initDB());

  // cek db
  await getDB();
  await app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    credentials: true,
  });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();

// kedepannya kalau multikoneksi
export const connections: Map<string, DataSource> = new Map();

