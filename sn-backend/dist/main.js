import { NestFactory } from '@nestjs/core';
import { sn_AppModule } from './app.module.js';
import bodyParser from 'body-parser';
async function sn_bootstrap() {
    const sn_PORT = process.env.PORT || 5001;
    const sn_app = await NestFactory.create(sn_AppModule);
    sn_app.enableCors();
    sn_app.use(bodyParser.json());
    await sn_app.listen(sn_PORT, () => {
        console.log(`Server started on port = ${sn_PORT}`);
    });
}
sn_bootstrap();
//# sourceMappingURL=main.js.map