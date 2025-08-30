var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, DataType, ForeignKey, Model, Table, } from 'sequelize-typescript';
import { sn_User } from './user.model.js';
let sn_Chat = class sn_Chat extends Model {
};
__decorate([
    Column({
        type: DataType.UUID,
        unique: true,
        primaryKey: true,
        defaultValue: DataType.UUIDV4,
    }),
    __metadata("design:type", String)
], sn_Chat.prototype, "id", void 0);
__decorate([
    ForeignKey(() => sn_User),
    Column({ type: DataType.UUID }),
    __metadata("design:type", String)
], sn_Chat.prototype, "userId", void 0);
sn_Chat = __decorate([
    Table({ tableName: 'Chat' })
], sn_Chat);
export { sn_Chat };
//# sourceMappingURL=chat.model.js.map