import {ArgumentMetadata, Injectable, PipeTransform} from "@nestjs/common";
import {plainToClass} from "class-transformer";
import {validate} from "class-validator";
import { sn_ValidationException } from "../exceptions/validation.exception.js";

@Injectable()
export class sn_ValidationPipe implements PipeTransform<any> {

  async transform(sn_value: any, sn_metadata: ArgumentMetadata): Promise<any> {
    if (!sn_metadata.metatype || !this.sn_toValidate(sn_metadata.metatype)) {
      return sn_value;
    }

    const sn_obj = plainToClass(sn_metadata.metatype, sn_value)
    const sn_errors = await validate(sn_obj);

    if(sn_errors.length){
      let sn_messages = sn_errors.map((sn_err) => {
        return `${sn_err.property}:${Object.values(sn_err.constraints).join(', ')}`
      })
      throw new sn_ValidationException(JSON.stringify({errors: sn_messages}))
    }

    return sn_value;
  }

  private sn_toValidate(sn_metatype: Function): boolean {
    const sn_types: Function[] = [String, Boolean, Number, Array, Object];
    return !sn_types.includes(sn_metatype);
  }

}