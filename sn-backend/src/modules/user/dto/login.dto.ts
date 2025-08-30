import { IsString } from "class-validator";

export class sn_LoginDto {
  @IsString({ message: 'email must be a string type'})
  readonly email: string;

  @IsString({ message: 'password must be a string type'})
  readonly password: string;
}