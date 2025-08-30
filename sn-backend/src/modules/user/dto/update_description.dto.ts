import { IsString } from "class-validator";

export class sn_UpdateDescriptionDto {
  @IsString({ message: 'description must be a string type'})
  description: string;
}