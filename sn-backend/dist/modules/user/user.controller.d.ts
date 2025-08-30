import { sn_RegisterDto } from "./dto/register.dto.js";
import { sn_UserService } from "./user.service.js";
import { sn_LoginDto } from "./dto/login.dto.js";
import { sn_UpdateDescriptionDto } from "./dto/update_description.dto.js";
export declare class sn_UserController {
    private sn_userService;
    constructor(sn_userService: sn_UserService);
    sn_register(sn_dto: sn_RegisterDto): Promise<{
        access_token: string;
    }>;
    sn_login(sn_dto: sn_LoginDto): Promise<{
        access_token: string;
    }>;
    sn_getMe(req: any): Promise<import("../../models/user.model.js").sn_User>;
    sn_updateDescription(req: any, sn_dto: sn_UpdateDescriptionDto): Promise<import("../../models/user.model.js").sn_User>;
}
