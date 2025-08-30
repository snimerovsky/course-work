import { CanActivate, ExecutionContext } from "@nestjs/common";
import { Observable } from "rxjs";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
export declare class sn_JwtLogoutAuthGuard implements CanActivate {
    private sn_jwtService;
    private sn_configService;
    constructor(sn_jwtService: JwtService, sn_configService: ConfigService);
    canActivate(sn_context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean>;
    private sn_validateUserToken;
}
