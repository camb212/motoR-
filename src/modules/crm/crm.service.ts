import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Lead } from './entity/lead.entity';
import { CrearLeadDto } from './dto/create-lead.dto';
export type EstadoLead = 'nuevo' | 'contactado' | 'cotizado' | 'cerrado';


@Injectable()
export class CrmService {
    constructor(
        @InjectRepository(Lead)
        private readonly leadRepository: Repository<Lead>,
    ) { }

    async crear(dto: CrearLeadDto) {
        const nuevo = this.leadRepository.create(dto);
        return this.leadRepository.save(nuevo);
    }

    async buscarTodos() {
        return this.leadRepository.find();
    }

    async actualizarEstado(id: number, estado: Lead['estado']) {
        const lead = await this.leadRepository.findOneBy({ id });

        if (!lead) {
            throw new NotFoundException('Lead no encontrado');
        }

        lead.estado = estado;

        return this.leadRepository.save(lead);
    }
}
