var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { sn_User } from './models/user.model.js';
import { sn_Chat } from './models/chat.model.js';
import { sn_Message } from './models/message.model.js';
import { sn_UserModule } from './modules/user/user.module.js';
import { sn_SystemsGlobalModule } from './modules/systems-global/systems-global.module.js';
import { sn_ChatModule } from './modules/chat/chat.module.js';
let sn_AppModule = class sn_AppModule {
};
sn_AppModule = __decorate([
    Module({
        imports: [
            ConfigModule.forRoot({
                envFilePath: '.env',
                isGlobal: true,
            }),
            SequelizeModule.forRoot({
                dialect: 'postgres',
                host: process.env.POSTGRES_HOST,
                port: Number(process.env.POSTGRES_PORT),
                username: process.env.POSTGRES_USER,
                password: process.env.POSTGRES_PASSWORD,
                database: process.env.POSTGRES_DB,
                models: [sn_User, sn_Chat, sn_Message],
                autoLoadModels: true,
            }),
            sn_SystemsGlobalModule, sn_UserModule, sn_ChatModule
        ],
    })
], sn_AppModule);
export { sn_AppModule };
//# sourceMappingURL=app.module.js.map