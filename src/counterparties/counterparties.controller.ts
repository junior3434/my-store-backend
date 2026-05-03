import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CounterpartiesService } from './counterparties.service';

@UseGuards(JwtAuthGuard)
@Controller('counterparties')
export class CounterpartiesController {
  constructor(private readonly counterpartiesService: CounterpartiesService) {}

  @Get()
  findAll() {
    return this.counterpartiesService.findAll();
  }

  @Post()
  create(@Body() body: { name: string; email?: string; phone?: string }) {
    return this.counterpartiesService.create(body);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: Record<string, unknown>) {
    return this.counterpartiesService.update(id, body as never);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.counterpartiesService.remove(id);
  }
}
