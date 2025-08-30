import { Model } from 'sequelize-typescript';
import { sn_Chat } from './chat.model.js';
export declare class sn_Message extends Model<sn_Message> {
    id: string;
    chatId: string;
    chat: sn_Chat;
    userId: string;
    message: string;
    imageLink: string;
}
