import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { sn_User } from './models/user.model.js';
import { sn_Chat } from './models/chat.model.js';
import { sn_Message } from './models/message.model.js';
import { sn_UserModule } from './modules/user/user.module.js';
import { sn_SystemsGlobalModule } from './modules/systems-global/systems-global.module.js';
import { sn_ChatModule } from './modules/chat/chat.module.js';

@Module({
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
export class sn_AppModule {}
