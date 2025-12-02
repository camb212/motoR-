import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('leads')
export class Lead {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'varchar', length: 20 })
  telefono: string;

  @Column({ type: 'varchar', length: 150 })
  email: string;

  @Column({
    type: 'enum',
    enum: ['nuevo', 'contactado', 'cotizado', 'cerrado'],
    default: 'nuevo',
  })
  estado: 'nuevo' | 'contactado' | 'cotizado' | 'cerrado';

  @Column({ type: 'varchar', length: 100, nullable: true })
  modeloInteres?: string;

  @Column({ type: 'text', nullable: true })
  notas?: string;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
