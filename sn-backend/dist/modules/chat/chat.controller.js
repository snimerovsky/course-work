var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Post, UseGuards, UsePipes, Request, Param, ParseUUIDPipe, Get } from "@nestjs/common";
import { sn_ChatService } from "./chat.service.js";
import { sn_ValidationPipe } from "../../common/pipes/validation.pipe.js";
import { sn_JwtAuthGuard } from "../user/guards/jwt-auth.guard.js";
import { sn_SendMessageDto } from "./dto/send-message.dto.js";
let sn_ChatController = class sn_ChatController {
    constructor(sn_chatService) {
        this.sn_chatService = sn_chatService;
    }
    sn_startChat(req, sn_dto) {
        return this.sn_chatService.sn_startChat(req.user?.id || '', sn_dto);
    }
    sn_sendMessage(req, sn_chatId, sn_dto) {
        return this.sn_chatService.sn_sendMessage(req.user?.id || '', sn_chatId, sn_dto);
    }
    sn_getChatMessages(sn_chatId) {
        return this.sn_chatService.sn_getChatMessages(sn_chatId);
    }
};
__decorate([
    Post('/start'),
    UsePipes(sn_ValidationPipe),
    UseGuards(sn_JwtAuthGuard),
    __param(0, Request()),
    __param(1, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, sn_SendMessageDto]),
    __metadata("design:returntype", void 0)
], sn_ChatController.prototype, "sn_startChat", null);
__decorate([
    Post('/:chatId/send-message'),
    UsePipes(sn_ValidationPipe),
    UseGuards(sn_JwtAuthGuard),
    __param(0, Request()),
    __param(1, Param('chatId', ParseUUIDPipe)),
    __param(2, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, sn_SendMessageDto]),
    __metadata("design:returntype", void 0)
], sn_ChatController.prototype, "sn_sendMessage", null);
__decorate([
    Get('/:chatId/messages'),
    UseGuards(sn_JwtAuthGuard),
    __param(0, Param('chatId', ParseUUIDPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], sn_ChatController.prototype, "sn_getChatMessages", null);
sn_ChatController = __decorate([
    Controller('chat'),
    __metadata("design:paramtypes", [sn_ChatService])
], sn_ChatController);
export { sn_ChatController };
//# sourceMappingURL=chat.controller.js.map