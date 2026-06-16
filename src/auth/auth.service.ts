import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { User } from '../users/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private usersService: UsersService,
  ) {}


  async login(email: string, password: string) {
    const user = await this.usersService.findByEmail(email);

    if (!user || user.password !== password) {
      throw new UnauthorizedException('Credenciales inválidas');
    }

    return {
      mensaje: '¡Login exitoso!',
      usuario: { id: user.id, name: user.name, email: user.email },
      ...this.generateToken(user),
    };
  }

  generateToken(user: User): { access_token: string } {
    const payload = {
      sub: user.id,
      email: user.email,
      name: user.name,
    };
    return { access_token: this.jwtService.sign(payload) };
  }
}
