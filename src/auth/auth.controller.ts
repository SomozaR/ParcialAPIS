import { Controller, Post, Get, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { IsEmail, IsString } from 'class-validator';
import { AuthService } from './auth.service';


export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}


  @ApiOperation({ summary: 'Login simulado (email + password) → devuelve JWT' })
  @Post('login')
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto.email, dto.password);
  }



  @ApiOperation({ summary: 'Iniciar sesión con Google' })
  @UseGuards(AuthGuard('google'))
  @Get('google')
  googleLogin() {

  }

  @ApiOperation({ summary: 'Callback de Google OAuth' })
  @UseGuards(AuthGuard('google'))
  @Get('google/redirect')
  googleRedirect(@Request() req) {
    const token = this.authService.generateToken(req.user);
    return {
      mensaje: '¡Login con Google exitoso!',
      usuario: {
        id: req.user.id,
        name: req.user.name,
        email: req.user.email,
      },
      ...token,
    };
  }
}
