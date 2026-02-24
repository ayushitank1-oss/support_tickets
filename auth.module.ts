import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { JwtStrategy } from './jwt.strategy';
import { AuthController } from './auth.controller';
import { UsersService } from 'src/users/users.service';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [
    PassportModule,
    JwtModule.register({
      secret: 'dbd628e8a5b60f452b6c57f1a5f92f647495b5251b92059e4d363ef8e3923b58', 
      signOptions: { expiresIn: '60m' }, 
    }),
    UsersModule
  ],
  providers: [AuthService, JwtStrategy , ],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}