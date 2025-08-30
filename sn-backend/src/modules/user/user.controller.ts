import { Body, Controller, Get, Post, UseGuards, UsePipes, Request, Patch } from "@nestjs/common";
import { sn_ValidationPipe } from "../../common/pipes/validation.pipe.js";
import { sn_RegisterDto } from "./dto/register.dto.js";
import { sn_UserService } from "./user.service.js";
import { sn_LoginDto } from "./dto/login.dto.js";
import { sn_JwtAuthGuard } from "./guards/jwt-auth.guard.js";
import { sn_UpdateDescriptionDto } from "./dto/update_description.dto.js";

@Controller('user')
export class sn_UserController {
    constructor(private sn_userService: sn_UserService) {}

    @Post('/register')
    @UsePipes(sn_ValidationPipe)
    sn_register(@Body() sn_dto: sn_RegisterDto){
        return this.sn_userService.sn_register(sn_dto);
    }

    @Post('/login')
    @UsePipes(sn_ValidationPipe)
    sn_login(@Body() sn_dto: sn_LoginDto){
        return this.sn_userService.sn_login(sn_dto);
    }

    @Get('/me')
    @UseGuards(sn_JwtAuthGuard)
    sn_getMe(@Request() req: any){
        return this.sn_userService.sn_getUserById(req.user?.id || '');
    }

    @Patch('/description')
    @UsePipes(sn_ValidationPipe)
    @UseGuards(sn_JwtAuthGuard)
    sn_updateDescription(@Request() req: any, @Body() sn_dto: sn_UpdateDescriptionDto){
        return this.sn_userService.sn_updateDescription(req.user?.id || '', sn_dto);
    }
  }