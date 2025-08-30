import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class sn_JwtAuthGuard implements CanActivate {
  constructor(
    private sn_jwtService: JwtService,
    private sn_configService: ConfigService,
  ) {}

  canActivate(
    sn_context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const sn_req = sn_context.switchToHttp().getRequest();

    try {
      const sn_authHeader = sn_req.headers.authorization;
      const sn_bearer = sn_authHeader.split(' ')[0];
      const sn_token = sn_authHeader.split(' ')[1];

      if (sn_bearer !== 'Bearer' || !sn_token) {
        throw new UnauthorizedException({ message: 'User is not authorized' });
      }

      const sn_user = this.sn_jwtService.verify(sn_token, {
        secret: process.env.SECRET_ACCESS_KEY ?? this.sn_configService.get<string>('SECRET_ACCESS_KEY'),
      });

      sn_req.user = sn_user;

      return true;
    } catch (error) {
      throw new UnauthorizedException({ message: 'User is not authorized' });
    }
  }
}
