import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { sn_User } from "../../models/user.model.js";
import { sn_RegisterDto } from "./dto/register.dto.js";
import {JwtService} from "@nestjs/jwt";
import { sn_LoginDto } from "./dto/login.dto.js";
import * as bcrypt from 'bcryptjs';
import { sn_UpdateDescriptionDto } from "./dto/update_description.dto.js";

@Injectable()
export class sn_UserService {

  constructor(
    @InjectModel(sn_User) private sn_userRepository: typeof sn_User,
    private sn_jwtService: JwtService
  ) {}

  async sn_register(sn_dto: sn_RegisterDto) {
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

  async sn_login(sn_dto: sn_LoginDto) {
    const sn_user = await this.sn_userRepository.findOne({ where: { email: sn_dto.email }, attributes: { include: ['password'] } });
    
    const sn_passwordEquals = await this.sn_hashCompare(sn_dto.password, sn_user?.password ?? "")

    if (!sn_user || !sn_passwordEquals) {
      throw new HttpException('Incorrect email or password', HttpStatus.BAD_REQUEST)
    }

    const sn_userToken = await this.sn_generateUserToken(sn_user);

    return { access_token: sn_userToken };
  }

  async sn_getUserById(sn_id: string) {
    return await this.sn_userRepository.findOne({ where: { id: sn_id } });
  }

  async sn_getUserDescriptionById(sn_id: string) {
    const sn_user = await this.sn_userRepository.findOne({ where: { id: sn_id } });

    return sn_user?.description;
  }

  async sn_updateDescription(sn_id: string, sn_dto: sn_UpdateDescriptionDto) {
    const sn_user = await this.sn_getUserById(sn_id);
    
    if (!sn_user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    sn_user.description = sn_dto.description;
    await sn_user.save();

    return sn_user;
  }

  private async sn_hashData(sn_value: string) {
    return await bcrypt.hash(sn_value, Number(process.env.BCRYPT_SALT_ROUND));
  }

  private async sn_hashCompare(sn_value: string, sn_hashedValue: string) {
      return await bcrypt.compare(sn_value, sn_hashedValue);
  }

  private async sn_generateUserToken(sn_user: sn_User){
    return this.sn_jwtService.sign({ id: sn_user.id }, {
      secret: process.env.SECRET_ACCESS_KEY
    });
  }
}