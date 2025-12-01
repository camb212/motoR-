import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Put,
  Delete,
  Query,
  ParseIntPipe,
} from '@nestjs/common';
import { InventarioService } from './inventario.service';
import { CrearMotocicletaDto } from './dto/crear-motocicleta.dto';

@Controller('inventario')
export class InventarioController {
  constructor(private readonly inventarioService: InventarioService) {}

  @Post()
  crear(@Body() dto: CrearMotocicletaDto) {
    return this.inventarioService.crear(dto);
  }

  @Get()
  buscarTodas(@Query() consulta: any) {
    return this.inventarioService.buscarTodas(consulta);
  }

  @Get(':id')
  buscarUna(@Param('id', ParseIntPipe) id: number) {
    return this.inventarioService.buscarUna(id);
  }

  @Put(':id')
  actualizar(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: Partial<CrearMotocicletaDto>,
  ) {
    return this.inventarioService.actualizar(id, dto);
  }

  @Delete(':id')
  eliminar(@Param('id', ParseIntPipe) id: number) {
    return this.inventarioService.eliminar(id);
  }
}
