import { IsString } from "class-validator";

export class sn_RegisterDto {
  @IsString({ message: 'name must be a string type'})
  readonly name: string;

  @IsString({ message: 'email must be a string type'})
  readonly email: string;

  @IsString({ message: 'password must be a string type'})
  readonly password: string;

  @IsString({ message: 'description must be a string type'})
  readonly description: string;
}