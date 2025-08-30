import { ArgumentMetadata, PipeTransform } from "@nestjs/common";
export declare class sn_ValidationPipe implements PipeTransform<any> {
    transform(sn_value: any, sn_metadata: ArgumentMetadata): Promise<any>;
    private sn_toValidate;
}
