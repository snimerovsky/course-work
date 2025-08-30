var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { sn_ChatService } from "./chat.service.js";
import { sn_ChatController } from "./chat.controller.js";
import { sn_Chat } from "../../models/chat.model.js";
import { sn_Message } from "../../models/message.model.js";
import { sn_UserModule } from "../user/user.module.js";
let sn_ChatModule = class sn_ChatModule {
};
sn_ChatModule = __decorate([
    Module({
        providers: [sn_ChatService],
        controllers: [sn_ChatController],
        imports: [
            SequelizeModule.forFeature([sn_Chat, sn_Message]),
            sn_UserModule
        ],
    })
], sn_ChatModule);
export { sn_ChatModule };
//# sourceMappingURL=chat.module.js.map