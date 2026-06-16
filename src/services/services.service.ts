import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './service.entity';
import { User } from '../users/user.entity';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private servicesRepository: Repository<Service>,
  ) {}

  // Crear servicio — el provider viene del token JWT, no del body
  async create(
    data: { title: string; category: string; description: string; price: number },
    provider: User,
  ): Promise<Service> {
    const service = this.servicesRepository.create({
      title: data.title,
      category: data.category,
      description: data.description,
      price: data.price,
      provider,
    });
    return this.servicesRepository.save(service);
  }

  // Listado público: incluye al proveedor (eager) para mostrar su nombre
  async findAllPublic(): Promise<any[]> {
    const services = await this.servicesRepository.find({
      order: { createdAt: 'DESC' },
    });

    // Devolvemos solo lo necesario: título, categoría, precio y nombre del freelancer
    return services.map((s) => ({
      id: s.id,
      title: s.title,
      category: s.category,
      description: s.description,
      price: Number(s.price),
      provider: s.provider?.name ?? 'Desconocido',
    }));
  }
}
