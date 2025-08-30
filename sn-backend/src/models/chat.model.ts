import {
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { sn_User } from './user.model.js';

@Table({ tableName: 'Chat' })
export class sn_Chat extends Model<sn_Chat> {
  @Column({
    type: DataType.UUID,
    unique: true,
    primaryKey: true,
    defaultValue: DataType.UUIDV4,
  })
  id: string;

  @ForeignKey(() => sn_User)
  @Column({ type: DataType.UUID })
  userId: string;
}
