import { sn_Chat } from "../../models/chat.model.js";
import { sn_Message } from "../../models/message.model.js";
import { sn_SendMessageDto } from "./dto/send-message.dto.js";
import { sn_UserService } from "../user/user.service.js";
export declare class sn_ChatService {
    private sn_chatRepository;
    private sn_messageRepository;
    private sn_userService;
    constructor(sn_chatRepository: typeof sn_Chat, sn_messageRepository: typeof sn_Message, sn_userService: sn_UserService);
    sn_startChat(sn_userId: string, sn_dto: sn_SendMessageDto): Promise<{
        chatId: string;
        answer: sn_Message;
    }>;
    sn_sendMessage(sn_userId: string, sn_chatId: string, sn_dto: sn_SendMessageDto): Promise<{
        chatId: string;
        answer: sn_Message;
    }>;
    sn_getChatMessages(sn_chatId: string): Promise<sn_Message[]>;
    private sn_getResponseFromAssistant;
    private sn_getResponseFromLLM;
    private sn_getChatHistory;
    private sn_getLanguageFromLastUserMessage;
    private sn_getChatUserId;
    private sn_clearAllChats;
    private sn_getModel;
}
