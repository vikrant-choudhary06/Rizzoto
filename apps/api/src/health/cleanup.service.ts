import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { PrismaService } from '../prisma/prisma.service';

/** Clears out rows that are only useful for a short while. */
@Injectable()
export class CleanupService {
  private readonly logger = new Logger(CleanupService.name);

  constructor(private prisma: PrismaService) {}

  @Cron(CronExpression.EVERY_DAY_AT_4AM)
  async run() {
    const dayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const monthAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);

    // Bound each run, including catch-up after downtime. Later runs drain the rest.
    let codes = 0;
    let sessions = 0;
    for (let batch = 0; batch < 10; batch++) {
      const expired = await this.prisma.otpCode.findMany({
        where: { createdAt: { lt: dayAgo } },
        select: { id: true },
        take: 500,
      });
      if (!expired.length) break;
      codes += (
        await this.prisma.otpCode.deleteMany({
          where: { id: { in: expired.map((row) => row.id) } },
        })
      ).count;
    }
    for (let batch = 0; batch < 10; batch++) {
      const expired = await this.prisma.session.findMany({
        where: { OR: [{ expiresAt: { lt: monthAgo } }, { revokedAt: { lt: monthAgo } }] },
        select: { id: true },
        take: 500,
      });
      if (!expired.length) break;
      sessions += (
        await this.prisma.session.deleteMany({
          where: { id: { in: expired.map((row) => row.id) } },
        })
      ).count;
    }
    this.logger.log(`Removed ${codes} login codes and ${sessions} old sessions`);
  }
}
