import { sn_User } from "../../models/user.model.js";
import { sn_RegisterDto } from "./dto/register.dto.js";
import { JwtService } from "@nestjs/jwt";
import { sn_LoginDto } from "./dto/login.dto.js";
import { sn_UpdateDescriptionDto } from "./dto/update_description.dto.js";
export declare class sn_UserService {
    private sn_userRepository;
    private sn_jwtService;
    constructor(sn_userRepository: typeof sn_User, sn_jwtService: JwtService);
    sn_register(sn_dto: sn_RegisterDto): Promise<{
        access_token: string;
    }>;
    sn_login(sn_dto: sn_LoginDto): Promise<{
        access_token: string;
    }>;
    sn_getUserById(sn_id: string): Promise<sn_User>;
    sn_getUserDescriptionById(sn_id: string): Promise<string>;
    sn_updateDescription(sn_id: string, sn_dto: sn_UpdateDescriptionDto): Promise<sn_User>;
    private sn_hashData;
    private sn_hashCompare;
    private sn_generateUserToken;
}
