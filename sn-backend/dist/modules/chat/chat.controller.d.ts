import { sn_ChatService } from "./chat.service.js";
import { sn_SendMessageDto } from "./dto/send-message.dto.js";
export declare class sn_ChatController {
    private sn_chatService;
    constructor(sn_chatService: sn_ChatService);
    sn_startChat(req: any, sn_dto: sn_SendMessageDto): Promise<{
        chatId: string;
        answer: import("../../models/message.model.js").sn_Message;
    }>;
    sn_sendMessage(req: any, sn_chatId: string, sn_dto: sn_SendMessageDto): Promise<{
        chatId: string;
        answer: import("../../models/message.model.js").sn_Message;
    }>;
    sn_getChatMessages(sn_chatId: string): Promise<import("../../models/message.model.js").sn_Message[]>;
}
