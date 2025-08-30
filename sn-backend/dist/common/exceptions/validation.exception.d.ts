import { HttpException } from "@nestjs/common";
export declare class sn_ValidationException extends HttpException {
    sn_messages: any;
    constructor(sn_response: any);
}
