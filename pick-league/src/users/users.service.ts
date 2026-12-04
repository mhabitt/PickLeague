import { Injectable, ConflictException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findById(id: string) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }

  async findByGoogleId(googleId: string) {
    return this.prisma.user.findUnique({ where: { googleId } });
  }

  async createLocal(email: string, username: string, password: string) {
    const existing = await this.prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    });
    if (existing) {
      throw new ConflictException('Email or username already in use');
    }
    const passwordHash = await bcrypt.hash(password, 10);
    return this.prisma.user.create({
      data: { email, username, passwordHash },
      select: { id: true, email: true, username: true, avatarUrl: true, createdAt: true },
    });
  }

  async findOrCreateGoogle(googleId: string, email: string, username: string, avatarUrl?: string) {
    const existing = await this.findByGoogleId(googleId);
    if (existing) return existing;

    // Email might already exist (account merge scenario — keep it simple for now)
    const byEmail = await this.findByEmail(email);
    if (byEmail) {
      return this.prisma.user.update({
        where: { id: byEmail.id },
        data: { googleId, avatarUrl: avatarUrl ?? byEmail.avatarUrl },
      });
    }

    // Ensure unique username
    let finalUsername = username;
    const taken = await this.prisma.user.findUnique({ where: { username } });
    if (taken) finalUsername = `${username}_${Date.now()}`;

    return this.prisma.user.create({
      data: { email, username: finalUsername, googleId, avatarUrl },
    });
  }

  async validatePassword(user: { passwordHash: string | null }, password: string): Promise<boolean> {
    if (!user.passwordHash) return false;
    return bcrypt.compare(password, user.passwordHash);
  }
}
