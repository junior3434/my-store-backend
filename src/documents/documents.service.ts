import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DocumentsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.document.findMany({
      include: { counterparty: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  create(data: {
    number: string;
    type: 'SALE' | 'PURCHASE';
    total: number;
    counterpartyId?: string;
  }) {
    return this.prisma.document.create({
      data: {
        number: data.number,
        type: data.type,
        total: Number(data.total),
        counterpartyId: data.counterpartyId || null,
      },
    });
  }

  remove(id: string) {
    return this.prisma.document.delete({ where: { id } });
  }
}
