import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
} from 'typeorm';
import { User } from '../users/user.entity';

@Entity('services')
export class Service {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string; // ej: "Diseño de logo profesional"

  @Column()
  category: string; // ej: Diseño, Desarrollo, Marketing, Redacción

  @Column('text')
  description: string;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number; // precio estimado en dólares

  // Relación ManyToOne con el freelancer que lo publica
  @ManyToOne(() => User, (user) => user.services, { eager: true })
  provider: User;

  @CreateDateColumn()
  createdAt: Date;
}
