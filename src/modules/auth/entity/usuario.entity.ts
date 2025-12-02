import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'varchar', unique: true })
  email: string;

  @Column({ type: 'varchar' })
  contrasena: string;

  @Column({
    type: 'enum',
    enum: ['admin', 'vendedor', 'gerente'],
    default: 'vendedor',
  })
  rol: 'admin' | 'vendedor' | 'gerente';

  @Column({ type: 'boolean', default: true })
  activo: boolean;
}
