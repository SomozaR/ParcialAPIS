
import 'reflect-metadata';
import * as dotenv from 'dotenv';
import { DataSource } from 'typeorm';
import { User } from '../users/user.entity';
import { Service } from '../services/service.entity';

dotenv.config();

const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT ?? '5432'),
  username: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'freelancehub',
  entities: [User, Service],
  synchronize: true,
});

const FREELANCERS = [
  { email: 'ana@freelancehub.com', name: 'Ana Torres', password: '123456' },
  { email: 'luis@freelancehub.com', name: 'Luis Perez', password: '123456' },
];

const SERVICES = [
  {
    title: 'Diseno de logo profesional',
    category: 'Diseno',
    description: 'Logo en alta resolucion mas manual basico de marca.',
    price: 120,
    providerEmail: 'ana@freelancehub.com',
  },
  {
    title: 'Identidad visual para redes sociales',
    category: 'Diseno',
    description: 'Plantillas editables para Instagram, Facebook y portada.',
    price: 90,
    providerEmail: 'ana@freelancehub.com',
  },
  {
    title: 'Landing page en React',
    category: 'Desarrollo',
    description: 'Pagina de aterrizaje responsive con formulario de contacto.',
    price: 250,
    providerEmail: 'luis@freelancehub.com',
  },
  {
    title: 'API REST con NestJS',
    category: 'Desarrollo',
    description: 'API con autenticacion JWT, PostgreSQL y Swagger.',
    price: 400,
    providerEmail: 'luis@freelancehub.com',
  },
  {
    title: 'Redaccion de articulos SEO',
    category: 'Redaccion',
    description: 'Tres articulos de 800 palabras optimizados para buscadores.',
    price: 75,
    providerEmail: 'ana@freelancehub.com',
  },
];

async function run() {
  await dataSource.initialize();
  const userRepo = dataSource.getRepository(User);
  const serviceRepo = dataSource.getRepository(Service);

  for (const f of FREELANCERS) {
    const existing = await userRepo.findOne({ where: { email: f.email } });
    if (existing) {
      console.log(`Ya existe usuario: ${f.email}`);
      continue;
    }
    await userRepo.save(userRepo.create(f));
    console.log(`Freelancer creado: ${f.email}  (password: ${f.password})`);
  }

  for (const s of SERVICES) {
    const provider = await userRepo.findOne({ where: { email: s.providerEmail } });
    if (!provider) {
      console.log(`Sin proveedor para "${s.title}"`);
      continue;
    }

    const existing = await serviceRepo.findOne({
      where: { title: s.title, provider: { id: provider.id } },
      relations: { provider: true },
    });
    if (existing) {
      console.log(`Ya existe servicio: ${s.title}`);
      continue;
    }

    await serviceRepo.save(
      serviceRepo.create({
        title: s.title,
        category: s.category,
        description: s.description,
        price: s.price,
        provider,
      }),
    );
    console.log(`Servicio creado: ${s.title}  ->  ${provider.name}`);
  }

  console.log('\nSeed completado.\n');
  await dataSource.destroy();
}

run().catch((err) => {
  console.error('Error en el seed:', err);
  process.exit(1);
});
