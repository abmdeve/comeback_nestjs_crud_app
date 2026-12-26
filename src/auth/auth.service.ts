import { Injectable } from '@nestjs/common';
import argon2 from 'argon2';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service.js';
import { VerificationService } from '../verification/verification.service.js';
import { MessageService } from '../message/message.service.js';
import { CreateAuthDto } from './dto/create-auth.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private userService: UsersService,
    private jwtService: JwtService,
    private verificationTokenService: VerificationService,
    private emailService: MessageService,
  ) {}

  // FUNCTION TO ENCRYPT PASSWORD
  private async hashPassword({
    password,
  }: {
    password: string;
  }): Promise<string> {
    const hashedPassword = await argon2.hash(password, {
      type: argon2.argon2id,
      memoryCost: 265536,
      timeCost: 3,
      parallelism: 4,
    });
    return hashedPassword;
  }
  //   FUNCTION TO COMPARE PASSWORD
  private async isPasswordValid({
    password,
    hashedPassword,
  }: {
    password: string;
    hashedPassword: string;
  }) {
    const isPasswordValid = await argon2.verify(hashedPassword, password);
    return isPasswordValid;
  }

  //   FUNCTION TO REGISTER USER

  async register(authBody: CreateAuthDto): Promise<{ message: string }> {
    const {
      address1,
      address2,
      email,
      firstName,
    //   isVerified,
      lastName,
      role,
      tel1,
      tel2,
    } = authBody;

    const usesrExisting = await this
  }
}
