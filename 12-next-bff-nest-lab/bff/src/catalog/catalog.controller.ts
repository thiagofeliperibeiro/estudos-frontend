import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiKeyGuard } from '../common/api-key.guard';

const products = [
  { id: 1, name: 'Nest para Frontends', price: 649 },
  { id: 2, name: 'Arquitetura BFF com Nest', price: 799 },
  { id: 3, name: 'Monitoracao em Node', price: 459 }
];

@Controller()
export class CatalogController {
  @Get('health')
  health() {
    // Endpoint simples para monitoracao e readiness check.
    return { status: 'ok', now: new Date().toISOString() };
  }

  @UseGuards(ApiKeyGuard)
  @Get('catalog')
  catalog(@Query('search') search?: string) {
    // Controller mantem regra de apresentacao do contrato HTTP.
    // Regras de dominio podem migrar para service conforme crescer.
    const normalized = search?.trim().toLowerCase();
    const items = normalized
      ? products.filter((item) => item.name.toLowerCase().includes(normalized))
      : products;

    return { total: items.length, items };
  }
}
