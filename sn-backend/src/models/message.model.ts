import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { sn_User } from './user.model.js';
import { sn_Chat } from './chat.model.js';

@Table({ tableName: 'Message' })
export class sn_Message extends Model<sn_Message> {
  @Column({
    type: DataType.UUID,
    unique: true,
    primaryKey: true,
    defaultValue: DataType.UUIDV4,
  })
  id: string;

  @ForeignKey(() => sn_Chat)
  @Column({ type: DataType.UUID })
  chatId: string;

  @BelongsTo(() => sn_Chat, { foreignKey: 'chatId', onDelete: 'cascade' })
  chat: sn_Chat;

  @ForeignKey(() => sn_User)
  @Column({ type: DataType.UUID })
  userId: string;

  @Column({ type: DataType.TEXT })
  message: string;

  @Column({ type: DataType.TEXT, allowNull: true })
  imageLink: string;
}
