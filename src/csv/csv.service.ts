import { Injectable } from '@nestjs/common';
import { format, parseString } from 'fast-csv';
import { PrismaService } from '../prisma/prisma.service';

type CsvProduct = { name: string; sku: string; price: string; stock: string };

@Injectable()
export class CsvService {
  constructor(private readonly prisma: PrismaService) {}

  async importProducts(fileBuffer: Buffer) {
    const raw = fileBuffer.toString('utf8');
    const rows: CsvProduct[] = [];

    await new Promise<void>((resolve, reject) => {
      parseString(raw, { headers: true, trim: true })
        .on('error', reject)
        .on('data', (row, i) => {
          if (i === 0)console.log('TeST10!!!!!!!!!!', row.price, typeof row.price)
          rows.push(row as CsvProduct)
    })
        .on('end', () => resolve());
    });
    // console.log('TeST4!!!!!!!!!!', rows[0].price, Number(rows[0].stock))

    const created = await Promise.all(
      rows.map((row) =>
        this.prisma.product.create({
          data: {
            name: row.name,
            sku: row.sku,
            price: Number(row.price) || 0,
            stock: Number(row.stock),
          },
        }),
      ),
    );
    return { imported: created.length };
  }

  async exportProducts() {
    const rows = await this.prisma.product.findMany({ orderBy: { createdAt: 'desc' } });

    return await new Promise<string>((resolve, reject) => {
      let csv = '';
      const stream = format({ headers: true });
      stream.on('error', reject);
      stream.on('data', (chunk) => {
        csv += chunk.toString();
      });
      stream.on('end', () => resolve(csv));
      rows.forEach((row) => stream.write(row));
      stream.end();
    });
  }
}
