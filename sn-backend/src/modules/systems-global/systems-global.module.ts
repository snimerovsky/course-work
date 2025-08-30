import {Global, Module} from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import {config} from "rxjs";

@Global()
@Module({
    imports: [
        JwtModule.register({
            secret: process.env.SECRET_ACCESS_KEY || config['SECRET_ACCESS_KEY'],
        }),
    ],
    exports: [
        JwtModule,
    ]
})
export class sn_SystemsGlobalModule {}
