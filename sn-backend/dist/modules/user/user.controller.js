var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Get, Post, UseGuards, UsePipes, Request, Patch } from "@nestjs/common";
import { sn_ValidationPipe } from "../../common/pipes/validation.pipe.js";
import { sn_RegisterDto } from "./dto/register.dto.js";
import { sn_UserService } from "./user.service.js";
import { sn_LoginDto } from "./dto/login.dto.js";
import { sn_JwtAuthGuard } from "./guards/jwt-auth.guard.js";
import { sn_UpdateDescriptionDto } from "./dto/update_description.dto.js";
let sn_UserController = class sn_UserController {
    constructor(sn_userService) {
        this.sn_userService = sn_userService;
    }
    sn_register(sn_dto) {
        return this.sn_userService.sn_register(sn_dto);
    }
    sn_login(sn_dto) {
        return this.sn_userService.sn_login(sn_dto);
    }
    sn_getMe(req) {
        return this.sn_userService.sn_getUserById(req.user?.id || '');
    }
    sn_updateDescription(req, sn_dto) {
        return this.sn_userService.sn_updateDescription(req.user?.id || '', sn_dto);
    }
};
__decorate([
    Post('/register'),
    UsePipes(sn_ValidationPipe),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sn_RegisterDto]),
    __metadata("design:returntype", void 0)
], sn_UserController.prototype, "sn_register", null);
__decorate([
    Post('/login'),
    UsePipes(sn_ValidationPipe),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [sn_LoginDto]),
    __metadata("design:returntype", void 0)
], sn_UserController.prototype, "sn_login", null);
__decorate([
    Get('/me'),
    UseGuards(sn_JwtAuthGuard),
    __param(0, Request()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], sn_UserController.prototype, "sn_getMe", null);
__decorate([
    Patch('/description'),
    UsePipes(sn_ValidationPipe),
    UseGuards(sn_JwtAuthGuard),
    __param(0, Request()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, sn_UpdateDescriptionDto]),
    __metadata("design:returntype", void 0)
], sn_UserController.prototype, "sn_updateDescription", null);
sn_UserController = __decorate([
    Controller('user'),
    __metadata("design:paramtypes", [sn_UserService])
], sn_UserController);
export { sn_UserController };
//# sourceMappingURL=user.controller.js.map