import { Body, Controller, Post, UseGuards, UsePipes, Request, Param, ParseUUIDPipe, Get } from "@nestjs/common";
import { sn_ChatService } from "./chat.service.js";
import { sn_ValidationPipe } from "../../common/pipes/validation.pipe.js";
import { sn_JwtAuthGuard } from "../user/guards/jwt-auth.guard.js";
import { sn_SendMessageDto } from "./dto/send-message.dto.js";

@Controller('chat')
export class sn_ChatController {
    constructor(private sn_chatService: sn_ChatService) {}

    @Post('/start')
    @UsePipes(sn_ValidationPipe)
    @UseGuards(sn_JwtAuthGuard)
    sn_startChat(@Request() req: any, @Body() sn_dto: sn_SendMessageDto){
        return this.sn_chatService.sn_startChat(req.user?.id || '', sn_dto);
    }

    @Post('/:chatId/send-message')
    @UsePipes(sn_ValidationPipe)
    @UseGuards(sn_JwtAuthGuard)
    sn_sendMessage(@Request() req: any, @Param('chatId', ParseUUIDPipe) sn_chatId: string, @Body() sn_dto: sn_SendMessageDto){
        return this.sn_chatService.sn_sendMessage(req.user?.id || '', sn_chatId, sn_dto);
    }

    @Get('/:chatId/messages')
    @UseGuards(sn_JwtAuthGuard)
    sn_getChatMessages(@Param('chatId', ParseUUIDPipe) sn_chatId: string){
        return this.sn_chatService.sn_getChatMessages(sn_chatId);
    }
  }