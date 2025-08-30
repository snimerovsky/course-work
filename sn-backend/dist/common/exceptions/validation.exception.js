import { HttpException, HttpStatus } from "@nestjs/common";
export class sn_ValidationException extends HttpException {
    constructor(sn_response) {
        super(sn_response, HttpStatus.BAD_REQUEST);
        this.sn_messages = sn_response;
    }
}
//# sourceMappingURL=validation.exception.js.map