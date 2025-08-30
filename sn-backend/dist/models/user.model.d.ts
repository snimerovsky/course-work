import { Model } from 'sequelize-typescript';
export declare class sn_User extends Model<sn_User> {
    id: string;
    name: string;
    email: string;
    password: string;
    description: string;
}
