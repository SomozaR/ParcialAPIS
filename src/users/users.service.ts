import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}


  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } });
  }

  async findById(id: number): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id } });
  }

  async findAll(): Promise<User[]> {
    return this.usersRepository.find();
  }


  async findOrCreate(profile: {
    googleId: string;
    email: string;
    name: string;
    picture: string;
  }): Promise<User> {
    let user = await this.usersRepository.findOne({
      where: { googleId: profile.googleId },
    });

    if (!user) {
      user = await this.usersRepository.findOne({
        where: { email: profile.email },
      });

      if (user) {
        user.googleId = profile.googleId;
        user.picture = profile.picture;
        await this.usersRepository.save(user);
      } else {
        user = this.usersRepository.create({
          googleId: profile.googleId,
          email: profile.email,
          name: profile.name,
          picture: profile.picture,
        });
        await this.usersRepository.save(user);
      }
    }

    return user;
  }
}
