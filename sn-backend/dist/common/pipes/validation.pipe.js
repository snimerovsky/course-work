var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from "@nestjs/common";
import { plainToClass } from "class-transformer";
import { validate } from "class-validator";
import { sn_ValidationException } from "../exceptions/validation.exception.js";
let sn_ValidationPipe = class sn_ValidationPipe {
    async transform(sn_value, sn_metadata) {
        if (!sn_metadata.metatype || !this.sn_toValidate(sn_metadata.metatype)) {
            return sn_value;
        }
        const sn_obj = plainToClass(sn_metadata.metatype, sn_value);
        const sn_errors = await validate(sn_obj);
        if (sn_errors.length) {
            let sn_messages = sn_errors.map((sn_err) => {
                return `${sn_err.property}:${Object.values(sn_err.constraints).join(', ')}`;
            });
            throw new sn_ValidationException(JSON.stringify({ errors: sn_messages }));
        }
        return sn_value;
    }
    sn_toValidate(sn_metatype) {
        const sn_types = [String, Boolean, Number, Array, Object];
        return !sn_types.includes(sn_metatype);
    }
};
sn_ValidationPipe = __decorate([
    Injectable()
], sn_ValidationPipe);
export { sn_ValidationPipe };
//# sourceMappingURL=validation.pipe.js.map