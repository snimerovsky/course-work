var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BelongsTo, Column, DataType, ForeignKey, Model, Table, } from 'sequelize-typescript';
import { sn_User } from './user.model.js';
import { sn_Chat } from './chat.model.js';
let sn_Message = class sn_Message extends Model {
};
__decorate([
    Column({
        type: DataType.UUID,
        unique: true,
        primaryKey: true,
        defaultValue: DataType.UUIDV4,
    }),
    __metadata("design:type", String)
], sn_Message.prototype, "id", void 0);
__decorate([
    ForeignKey(() => sn_Chat),
    Column({ type: DataType.UUID }),
    __metadata("design:type", String)
], sn_Message.prototype, "chatId", void 0);
__decorate([
    BelongsTo(() => sn_Chat, { foreignKey: 'chatId', onDelete: 'cascade' }),
    __metadata("design:type", sn_Chat)
], sn_Message.prototype, "chat", void 0);
__decorate([
    ForeignKey(() => sn_User),
    Column({ type: DataType.UUID }),
    __metadata("design:type", String)
], sn_Message.prototype, "userId", void 0);
__decorate([
    Column({ type: DataType.TEXT }),
    __metadata("design:type", String)
], sn_Message.prototype, "message", void 0);
__decorate([
    Column({ type: DataType.TEXT, allowNull: true }),
    __metadata("design:type", String)
], sn_Message.prototype, "imageLink", void 0);
sn_Message = __decorate([
    Table({ tableName: 'Message' })
], sn_Message);
export { sn_Message };
//# sourceMappingURL=message.model.js.map