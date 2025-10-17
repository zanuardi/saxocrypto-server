"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.connections = void 0;
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
const database_helper_1 = require("./helpers/database.helper");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    exports.connections.set('saxodb', await (0, database_helper_1.initDB)());
    await (0, database_helper_1.getDB)();
    await app.enableCors({
        origin: '*',
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
        credentials: true,
    });
    await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
exports.connections = new Map();
//# sourceMappingURL=main.js.map