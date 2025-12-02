import { Controller, Get } from '@nestjs/common';
import { InventarioService } from '../inventario/inventario.service';
import { CrmService } from '../crm/crm.service';

@Controller('dashboard')
export class DashboardController {
    constructor(
        private inventarioService: InventarioService,
        private crmService: CrmService
    ) { }

    @Get('kpis')
    async obtenerKpis() {
        const motocicletas = await this.inventarioService.buscarTodas();
        const leads = await this.crmService.buscarTodos();

        return {
            totalMotocicletas: motocicletas.length,
            totalLeads: leads.length,
            leadsPorEstado: leads.reduce((acumulador, lead) => {
                acumulador[lead.estado] = (acumulador[lead.estado] || 0) + 1;
                return acumulador;
            }, {} as Record<string, number>),  // ✅ Agregar <string, number>
            valorInventario: motocicletas.reduce((total, moto) => {
                return total + (moto.precio * moto.stock);
            }, 0),
        };
    }
}