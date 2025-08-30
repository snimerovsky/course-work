import { Module } from "@nestjs/common";
import { sn_UserService } from "./user.service.js";
import { SequelizeModule } from "@nestjs/sequelize";
import { sn_UserController } from "./user.controller.js";
import { sn_User } from "../../models/user.model.js";

@Module({
  providers: [sn_UserService],
  controllers: [sn_UserController],
  imports: [
    SequelizeModule.forFeature([sn_User]),
  ],
  exports: [sn_UserService]
})
export class sn_UserModule {}