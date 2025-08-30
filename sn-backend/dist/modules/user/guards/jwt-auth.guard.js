var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, UnauthorizedException, } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
let sn_JwtAuthGuard = class sn_JwtAuthGuard {
    constructor(sn_jwtService, sn_configService) {
        this.sn_jwtService = sn_jwtService;
        this.sn_configService = sn_configService;
    }
    canActivate(sn_context) {
        const sn_req = sn_context.switchToHttp().getRequest();
        try {
            const sn_authHeader = sn_req.headers.authorization;
            const sn_bearer = sn_authHeader.split(' ')[0];
            const sn_token = sn_authHeader.split(' ')[1];
            if (sn_bearer !== 'Bearer' || !sn_token) {
                throw new UnauthorizedException({ message: 'User is not authorized' });
            }
            const sn_user = this.sn_jwtService.verify(sn_token, {
                secret: process.env.SECRET_ACCESS_KEY ?? this.sn_configService.get('SECRET_ACCESS_KEY'),
            });
            sn_req.user = sn_user;
            return true;
        }
        catch (error) {
            throw new UnauthorizedException({ message: 'User is not authorized' });
        }
    }
};
sn_JwtAuthGuard = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [JwtService,
        ConfigService])
], sn_JwtAuthGuard);
export { sn_JwtAuthGuard };
//# sourceMappingURL=jwt-auth.guard.js.map