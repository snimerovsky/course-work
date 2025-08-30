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
import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { sn_User } from "../../models/user.model.js";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from 'bcryptjs';
let sn_UserService = class sn_UserService {
    constructor(sn_userRepository, sn_jwtService) {
        this.sn_userRepository = sn_userRepository;
        this.sn_jwtService = sn_jwtService;
    }
    async sn_register(sn_dto) {
        const sn_doesUserExist = await this.sn_userRepository.findOne({ where: { email: sn_dto.email } });
        if (sn_doesUserExist) {
            throw new HttpException(`User with such email already exists`, HttpStatus.BAD_REQUEST);
        }
        const hashPassword = await this.sn_hashData(sn_dto.password);
        const sn_user = await this.sn_userRepository.create({
            name: sn_dto.name,
            email: sn_dto.email,
            password: hashPassword,
            description: sn_dto.description
        });
        const sn_userToken = await this.sn_generateUserToken(sn_user);
        return { access_token: sn_userToken };
    }
    async sn_login(sn_dto) {
        const sn_user = await this.sn_userRepository.findOne({ where: { email: sn_dto.email }, attributes: { include: ['password'] } });
        const sn_passwordEquals = await this.sn_hashCompare(sn_dto.password, sn_user?.password ?? "");
        if (!sn_user || !sn_passwordEquals) {
            throw new HttpException('Incorrect email or password', HttpStatus.BAD_REQUEST);
        }
        const sn_userToken = await this.sn_generateUserToken(sn_user);
        return { access_token: sn_userToken };
    }
    async sn_getUserById(sn_id) {
        return await this.sn_userRepository.findOne({ where: { id: sn_id } });
    }
    async sn_getUserDescriptionById(sn_id) {
        const sn_user = await this.sn_userRepository.findOne({ where: { id: sn_id } });
        return sn_user?.description;
    }
    async sn_updateDescription(sn_id, sn_dto) {
        const sn_user = await this.sn_getUserById(sn_id);
        if (!sn_user) {
            throw new HttpException('User not found', HttpStatus.NOT_FOUND);
        }
        sn_user.description = sn_dto.description;
        await sn_user.save();
        return sn_user;
    }
    async sn_hashData(sn_value) {
        return await bcrypt.hash(sn_value, Number(process.env.BCRYPT_SALT_ROUND));
    }
    async sn_hashCompare(sn_value, sn_hashedValue) {
        return await bcrypt.compare(sn_value, sn_hashedValue);
    }
    async sn_generateUserToken(sn_user) {
        return this.sn_jwtService.sign({ id: sn_user.id }, {
            secret: process.env.SECRET_ACCESS_KEY
        });
    }
};
sn_UserService = __decorate([
    Injectable(),
    __param(0, InjectModel(sn_User)),
    __metadata("design:paramtypes", [Object, JwtService])
], sn_UserService);
export { sn_UserService };
//# sourceMappingURL=user.service.js.map