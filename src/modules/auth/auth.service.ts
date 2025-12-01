import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { Usuario } from './entity/usuario.entity';
import { RegistrarUsuarioDto } from './dto/registrar-usuario.dto';
import { IniciarSesionDto } from './dto/iniciar-sesion.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
    private readonly jwtService: JwtService,
  ) {}

  //----------------------------------------------------------
  // REGISTRAR USUARIO
  //----------------------------------------------------------
  async registrar(dto: RegistrarUsuarioDto) {
    const usuarioExistente = await this.usuarioRepository.findOne({
      where: { email: dto.email },
    });

    if (usuarioExistente) {
      throw new ConflictException('El email ya está registrado');
    }

    const contrasenaEncriptada = await bcrypt.hash(dto.contrasena, 10);

    const nuevoUsuario = this.usuarioRepository.create({
      ...dto,
      contrasena: contrasenaEncriptada,
    });

    const usuarioGuardado = await this.usuarioRepository.save(nuevoUsuario);

    const { contrasena, ...resultado } = usuarioGuardado;
    return resultado;
  }

  //----------------------------------------------------------
  // INICIAR SESIÓN
  //----------------------------------------------------------
  async iniciarSesion(dto: IniciarSesionDto) {
    const usuario = await this.usuarioRepository.findOne({
      where: { email: dto.email },
    });

    if (!usuario) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    const contrasenaValida = await bcrypt.compare(dto.contrasena, usuario.contrasena);
    if (!contrasenaValida) {
      throw new UnauthorizedException('Credenciales incorrectas');
    }

    if (!usuario.activo) {
      throw new UnauthorizedException('Usuario inactivo');
    }

    const payload = {
      sub: usuario.id,
      email: usuario.email,
      rol: usuario.rol,
    };

    return {
      access_token: this.jwtService.sign(payload),
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol,
      },
    };
  }

  //----------------------------------------------------------
  // VALIDAR USUARIO (USADO POR JWT STRATEGY)
  //----------------------------------------------------------
  async validarUsuario(email: string): Promise<any> {
    const usuario = await this.usuarioRepository.findOne({
      where: { email },
    });

    if (!usuario) return null;

    const { contrasena, ...resultado } = usuario;
    return resultado;
  }
}