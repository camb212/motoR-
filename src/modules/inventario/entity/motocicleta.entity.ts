import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('motocicletas')
export class Motocicleta {
@PrimaryGeneratedColumn()
id: number;

@Column({ type: 'varchar', length: 100 })
modelo: string;

@Column({ type: 'varchar', length: 100 })
marca: string;

@Column({ type: 'int' })
anio: number;

@Column({ type: 'decimal', precision: 10, scale: 2 })
precio: number;

@Column({
type: 'enum',
enum: ['nueva', 'usada'],
default: 'nueva',
})
condicion: 'nueva' | 'usada';

@Column({ type: 'int', default: 1 })
stock: number;

@Column({ type: 'varchar', length: 50, nullable: true })
color?: string;

@Column({ type: 'text', nullable: true })
descripcion?: string;

@CreateDateColumn()
createdAt: Date;

@UpdateDateColumn()
updatedAt: Date;
}
