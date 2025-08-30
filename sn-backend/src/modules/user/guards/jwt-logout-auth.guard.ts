import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException
} from "@nestjs/common";
import {Observable} from "rxjs";
import {JwtService} from "@nestjs/jwt";
import {ConfigService} from "@nestjs/config";

@Injectable()
export class sn_JwtLogoutAuthGuard implements CanActivate{
    constructor(private sn_jwtService: JwtService, private sn_configService: ConfigService) {}

    canActivate(sn_context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
        const sn_req = sn_context.switchToHttp().getRequest();

        try{
            const authHeader = sn_req.headers.authorization;
            const bearer = authHeader?.split(' ')[0];
            const token = authHeader?.split(' ')[1];

            if(bearer !== 'Bearer' || !token){
                throw new UnauthorizedException({message: 'User is not authorized'})
            }

            return this.sn_validateUserToken(token, sn_req)

        }catch (error){
            throw new UnauthorizedException({message: 'User is not authorized'})
        }
    }

    private sn_validateUserToken(sn_access_token, sn_req){
        let sn_accessSuccess = true;
        let sn_user = null;

        try {
            sn_user = this.sn_jwtService.verify(sn_access_token, {
                secret: process.env.SECRET_ACCESS_KEY ?? this.sn_configService.get<string>('SECRET_ACCESS_KEY')
            });
        }catch (err){
            sn_accessSuccess = false
        }

        sn_req.user = sn_user;

        return sn_accessSuccess;
    }
}
