import {
Controller,
Post,
Body,
HttpCode,
HttpStatus,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { IniciarSesionDto } from './dto/iniciar-sesion.dto';
import { RegistrarUsuarioDto } from './dto/registrar-usuario.dto';

@Controller('auth')
export class AuthController {
constructor(private readonly authService: AuthService) {}

// Registro de usuario
@Post('register')
async register(@Body() registerDto: RegistrarUsuarioDto) {
return this.authService.registrar(registerDto);
}

// Login
@HttpCode(HttpStatus.OK)
@Post('login')
async login(@Body() loginDto: IniciarSesionDto) {
return this.authService.iniciarSesion(loginDto);
}
}
