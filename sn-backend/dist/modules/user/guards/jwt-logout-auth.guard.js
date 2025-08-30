var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
let sn_JwtLogoutAuthGuard = class sn_JwtLogoutAuthGuard {
    constructor(sn_jwtService, sn_configService) {
        this.sn_jwtService = sn_jwtService;
        this.sn_configService = sn_configService;
    }
    canActivate(sn_context) {
        const sn_req = sn_context.switchToHttp().getRequest();
        try {
            const authHeader = sn_req.headers.authorization;
            const bearer = authHeader?.split(' ')[0];
            const token = authHeader?.split(' ')[1];
            if (bearer !== 'Bearer' || !token) {
                throw new UnauthorizedException({ message: 'User is not authorized' });
            }
            return this.sn_validateUserToken(token, sn_req);
        }
        catch (error) {
            throw new UnauthorizedException({ message: 'User is not authorized' });
        }
    }
    sn_validateUserToken(sn_access_token, sn_req) {
        let sn_accessSuccess = true;
        let sn_user = null;
        try {
            sn_user = this.sn_jwtService.verify(sn_access_token, {
                secret: process.env.SECRET_ACCESS_KEY ?? this.sn_configService.get('SECRET_ACCESS_KEY')
            });
        }
        catch (err) {
            sn_accessSuccess = false;
        }
        sn_req.user = sn_user;
        return sn_accessSuccess;
    }
};
sn_JwtLogoutAuthGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [JwtService, ConfigService])
], sn_JwtLogoutAuthGuard);
export { sn_JwtLogoutAuthGuard };
//# sourceMappingURL=jwt-logout-auth.guard.js.map