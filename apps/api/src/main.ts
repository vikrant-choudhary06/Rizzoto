import { Logger } from '@nestjs/common';
import { createApplication } from './bootstrap';

async function bootstrap() {
  const app = await createApplication();
  const port = Number(process.env.PORT ?? 4000);
  await app.listen(port);
  Logger.log(`API listening on :${port}`, 'Bootstrap');
}

void bootstrap();
