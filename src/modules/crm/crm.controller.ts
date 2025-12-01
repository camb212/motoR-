import { Controller, Post, Body, Get, Param, Patch, ParseIntPipe } from '@nestjs/common';
import { CrmService } from './crm.service';
import { CrearLeadDto } from './dto/create-lead.dto';
import { UpdateEstadoLeadDto } from './dto/update-lead-estado.dto';

@Controller('crm')
export class CrmController {
    constructor(private readonly crmService: CrmService) { }

    @Post('leads')
    crear(@Body() dto: CrearLeadDto) {
        return this.crmService.crear(dto);
    }

    @Get('leads')
    buscarTodos() {
        return this.crmService.buscarTodos();
    }

    @Patch('leads/:id/estado')
    actualizarEstado(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateEstadoLeadDto
    ) {
        return this.crmService.actualizarEstado(id, dto.estado);
    }

}
