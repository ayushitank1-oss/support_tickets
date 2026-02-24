import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'dbd628e8a5b60f452b6c57f1a5f92f647495b5251b92059e4d363ef8e3923b58', 
    });
  }

  async validate(payload: any) {
     return { userId: payload.sub, username: payload.username };
  }
}