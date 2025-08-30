import { Module } from "@nestjs/common";
import { SequelizeModule } from "@nestjs/sequelize";
import { sn_ChatService } from "./chat.service.js";
import { sn_ChatController } from "./chat.controller.js";
import { sn_Chat } from "../../models/chat.model.js";
import { sn_Message } from "../../models/message.model.js";
import { sn_UserModule } from "../user/user.module.js";

@Module({
  providers: [sn_ChatService],
  controllers: [sn_ChatController],
  imports: [
    SequelizeModule.forFeature([sn_Chat, sn_Message]),
    sn_UserModule
  ],
})
export class sn_ChatModule {}