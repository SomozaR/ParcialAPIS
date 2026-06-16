import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { Service } from '../services/service.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  email: string;

  @Column()
  name: string;

  // Solo para simular login con JWT (NO se cifra, según el parcial)
  @Column({ nullable: true })
  password: string;

  // Campos extra para soportar login con Google (opcional)
  @Column({ nullable: true })
  googleId: string;

  @Column({ nullable: true })
  picture: string;

  @CreateDateColumn()
  createdAt: Date;

  // Un freelancer (provider) puede publicar muchos servicios
  @OneToMany(() => Service, (service) => service.provider)
  services: Service[];
}
