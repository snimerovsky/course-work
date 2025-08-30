var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from "@nestjs/common";
import { sn_UserService } from "./user.service.js";
import { SequelizeModule } from "@nestjs/sequelize";
import { sn_UserController } from "./user.controller.js";
import { sn_User } from "../../models/user.model.js";
let sn_UserModule = class sn_UserModule {
};
sn_UserModule = __decorate([
    Module({
        providers: [sn_UserService],
        controllers: [sn_UserController],
        imports: [
            SequelizeModule.forFeature([sn_User]),
        ],
        exports: [sn_UserService]
    })
], sn_UserModule);
export { sn_UserModule };
//# sourceMappingURL=user.module.js.map