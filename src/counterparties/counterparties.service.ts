import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CounterpartiesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.counterparty.findMany({ orderBy: { createdAt: 'desc' } });
  }

  create(data: { name: string; email?: string; phone?: string }) {
    return this.prisma.counterparty.create({ data });
  }

  update(id: string, data: Partial<{ name: string; email: string; phone: string }>) {
    return this.prisma.counterparty.update({ where: { id }, data });
  }

  remove(id: string) {
    return this.prisma.counterparty.delete({ where: { id } });
  }
}
