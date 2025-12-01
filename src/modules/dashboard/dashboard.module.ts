import { Module } from '@nestjs/common';
import { DashboardController } from './dashboard.controller';
import { InventarioModule } from '../inventario/inventario.module';
import { CrmModule } from '../crm/crm.module';

@Module({
  imports: [InventarioModule, CrmModule],
  controllers: [DashboardController],
})
export class DashboardModule {}
