import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/users/users.service';
import bcrypt from 'bcrypt';
@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private usersService: UsersService 
  ) {}

  async validateUser(userid: number, pass: string): Promise<any> {
     const user = await this.usersService.findOne(userid);
     const hashed="";
     
     // 2. Compare passwords (use bcrypt.compare() in real app)
     if (user && pass==user.password) {
      const { password, ...result } = user;
      return result; 
    }
    return null;
  }

  async login(user: any) {
    const payload = { username: user.username, sub: user.id };
    
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}