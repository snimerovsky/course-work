import { IsString } from "class-validator";

export class sn_SendMessageDto {
  @IsString({ message: 'message must be a string type'})
  readonly message: string;
}