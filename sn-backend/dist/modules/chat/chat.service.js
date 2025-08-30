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
import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { sn_Chat } from "../../models/chat.model.js";
import { sn_Message } from "../../models/message.model.js";
import { ChatOpenAI } from "@langchain/openai";
import { tool } from "@langchain/core/tools";
import { z } from "zod";
import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts";
import { AIMessage, HumanMessage } from "@langchain/core/messages";
import { sn_processAssistantRecommendation } from "../../utils/google-maps.js";
import { sn_UserService } from "../user/user.service.js";
let sn_ChatService = class sn_ChatService {
    constructor(sn_chatRepository, sn_messageRepository, sn_userService) {
        this.sn_chatRepository = sn_chatRepository;
        this.sn_messageRepository = sn_messageRepository;
        this.sn_userService = sn_userService;
    }
    async sn_startChat(sn_userId, sn_dto) {
        await this.sn_clearAllChats(sn_userId);
        const sn_newChat = await this.sn_chatRepository.create({ userId: sn_userId });
        await this.sn_messageRepository.create({
            chatId: sn_newChat.id,
            userId: sn_userId,
            message: sn_dto.message,
        });
        const sn_answer = await this.sn_getResponseFromAssistant(sn_newChat.id);
        return {
            chatId: sn_newChat.id,
            answer: sn_answer
        };
    }
    async sn_sendMessage(sn_userId, sn_chatId, sn_dto) {
        await this.sn_messageRepository.create({
            chatId: sn_chatId,
            userId: sn_userId,
            message: sn_dto.message,
        });
        const sn_answer = await this.sn_getResponseFromAssistant(sn_chatId);
        return {
            chatId: sn_chatId,
            answer: sn_answer
        };
    }
    async sn_getChatMessages(sn_chatId) {
        return await this.sn_messageRepository.findAll({ where: { chatId: sn_chatId }, order: [['createdAt', 'asc']] });
    }
    async sn_getResponseFromAssistant(sn_chatId) {
        const sn_llmResult = await this.sn_getResponseFromLLM(sn_chatId);
        return await this.sn_messageRepository.create({
            chatId: sn_chatId,
            message: sn_llmResult.message,
            imageLink: sn_llmResult.imageLink
        });
    }
    async sn_getResponseFromLLM(sn_chatId) {
        const sn_messages = await this.sn_getChatMessages(sn_chatId);
        const sn_language = await this.sn_getLanguageFromLastUserMessage(sn_messages);
        const sn_userId = await this.sn_getChatUserId(sn_chatId);
        const sn_userDescription = await this.sn_userService.sn_getUserDescriptionById(sn_userId);
        const sn_responseRecommendationSchema = z.object({
            hikingTrailDescription: z.string().describe("Description and recommendation of the hiking trail"),
            hikingTrailAddress: z.string().describe("The exact and real address of the hiking trail which can be found on Google Maps"),
        });
        const sn_responseRecommendationTool = tool(sn_processAssistantRecommendation, {
            name: 'hiking_trail_recommendation',
            description: `Recommend the hiking trail for the user if he asks for one. Use ${sn_language} language`,
            schema: sn_responseRecommendationSchema
        });
        const sn_llmWithTools = this.sn_getModel().bindTools([sn_responseRecommendationTool]);
        const sn_promptTemplate = ChatPromptTemplate.fromMessages([
            ['system', `You are a helpful assistant that communicates with the user in ${sn_language} language on the hiking and nature topics.
        When user asks about a specific hiking recommendation in a specific place, or about related information, you should provide it by calling the hiking_trail_recommendation tool.
        Use user's preference as a starting point for the recommendation, which is "${sn_userDescription}".
        Below you will find the history of the conversation and the user's last message. Use it to communicate with the user. Your answer should not be longer than 100 words.`],
            new MessagesPlaceholder("chat_history"),
        ]);
        const sn_promptWithTools = sn_promptTemplate.pipe(sn_llmWithTools);
        const sn_result = await sn_promptWithTools.invoke({ chat_history: this.sn_getChatHistory(sn_messages) });
        if (sn_result.tool_calls?.length) {
            const { sn_message, sn_photoUrl } = await sn_responseRecommendationTool.invoke(sn_result.tool_calls[0].args);
            return {
                message: sn_message,
                imageLink: sn_photoUrl
            };
        }
        return {
            message: sn_result.content
        };
    }
    sn_getChatHistory(sn_messages) {
        const sn_result = [];
        for (const sn_message of sn_messages) {
            if (sn_message.userId) {
                sn_result.push(new HumanMessage(sn_message.message));
            }
            else {
                sn_result.push(new AIMessage(sn_message.message));
            }
        }
        return sn_result;
    }
    async sn_getLanguageFromLastUserMessage(sn_messages) {
        let sn_userMessage = '';
        for (let i = sn_messages.length - 1; i >= 0; i--) {
            if (sn_messages[i].userId) {
                sn_userMessage = sn_messages[i].message;
                break;
            }
        }
        const sn_languageObject = z.object({
            language: z.string().describe("The language of the user's message in English")
        });
        const sn_structuredLlm = this.sn_getModel().withStructuredOutput(sn_languageObject);
        const sn_result = await sn_structuredLlm.invoke(`Given the text: "${sn_userMessage}". Return the language of this text in English.`);
        return sn_result?.language || 'English';
    }
    async sn_getChatUserId(sn_chatId) {
        const sn_chat = await this.sn_chatRepository.findOne({ where: { id: sn_chatId }, attributes: ['userId'] });
        return sn_chat?.userId;
    }
    async sn_clearAllChats(sn_userId) {
        await this.sn_chatRepository.destroy({ where: { userId: sn_userId } });
    }
    sn_getModel() {
        return new ChatOpenAI({ model: 'gpt-5-nano' });
    }
};
sn_ChatService = __decorate([
    Injectable(),
    __param(0, InjectModel(sn_Chat)),
    __param(1, InjectModel(sn_Message)),
    __metadata("design:paramtypes", [Object, Object, sn_UserService])
], sn_ChatService);
export { sn_ChatService };
//# sourceMappingURL=chat.service.js.map