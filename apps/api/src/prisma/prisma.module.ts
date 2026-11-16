import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { isWorker, workerDatabase } from '../platform/worker-context';

@Global()
@Module({
  providers: [
    {
      provide: PrismaService,
      useFactory: () =>
        isWorker() ? workerDatabase(PrismaService.prototype) : new PrismaService(),
    },
  ],
  exports: [PrismaService],
})
export class PrismaModule {}
