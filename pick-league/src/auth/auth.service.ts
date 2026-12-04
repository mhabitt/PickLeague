import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtPayload } from './strategies/jwt.strategy';

@Injectable()
export class AuthService {
  constructor(
    private users: UsersService,
    private jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const user = await this.users.createLocal(dto.email, dto.username, dto.password);
    return { user, token: this.sign(user) };
  }

  async login(dto: LoginDto) {
    const user = await this.users.findByEmail(dto.email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const valid = await this.users.validatePassword(user, dto.password);
    if (!valid) throw new UnauthorizedException('Invalid credentials');

    const { passwordHash: _, ...safeUser } = user;
    return { user: safeUser, token: this.sign(user) };
  }

  loginWithGoogle(user: any) {
    const { passwordHash: _, ...safeUser } = user;
    return { user: safeUser, token: this.sign(user) };
  }

  private sign(user: { id: string; email: string; username: string }) {
    const payload: JwtPayload = { sub: user.id, email: user.email, username: user.username };
    return this.jwt.sign(payload);
  }
}
