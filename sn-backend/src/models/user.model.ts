import { Column, DataType, DefaultScope, Model, Table } from 'sequelize-typescript';

@Table({ tableName: 'User' })
@DefaultScope(() => ({
  attributes: { exclude: ['password'] },
}))
export class sn_User extends Model<sn_User> {
  @Column({
    type: DataType.UUID,
    unique: true,
    primaryKey: true,
    defaultValue: DataType.UUIDV4,
  })
  id: string;

  @Column({ type: DataType.STRING })
  name: string;

  @Column({ type: DataType.STRING })
  email: string;

  @Column({ type: DataType.TEXT })
  password: string;

  @Column({ type: DataType.TEXT })
  description: string;
}
