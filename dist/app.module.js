"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const _core_controller_1 = require("./controllers/_core.controller");
const _core_service_1 = require("./services/_core.service");
const auth_middleware_1 = require("./middlewares/auth.middleware");
const user_management_controller_1 = require("./controllers/user-management.controller");
const user_management_service_1 = require("./services/user-management.service");
const transaction_controller_1 = require("./controllers/transaction.controller");
const transaction_service_1 = require("./services/transaction.service");
const trading_service_1 = require("./services/trading.service");
const trading_controller_1 = require("./controllers/trading.controller");
const fiat_controller_1 = require("./controllers/fiat.controller");
const fiat_service_1 = require("./services/fiat.service");
const coinmarket_service_1 = require("./services/coinmarket.service");
const coinmarket_controller_1 = require("./controllers/coinmarket.controller");
const schedule_1 = require("@nestjs/schedule");
const coinmarket_cron_1 = require("./cron/coinmarket.cron");
const throttler_1 = require("@nestjs/throttler");
const config_helper_1 = require("./helpers/config.helper");
const serve_static_1 = require("@nestjs/serve-static");
const path_1 = require("path");
let AppModule = class AppModule {
    configure(consumer) {
        consumer
            .apply(auth_middleware_1.AuthMiddleware).exclude({
            path: config_helper_1.Config.getRevProxy(''),
            method: common_1.RequestMethod.ALL,
        }, {
            path: config_helper_1.Config.getRevProxy('user/registration/number-check'),
            method: common_1.RequestMethod.ALL,
        }, {
            path: config_helper_1.Config.getRevProxy('user/registration/user-reg'),
            method: common_1.RequestMethod.ALL
        }, {
            path: config_helper_1.Config.getRevProxy('user/login'),
            method: common_1.RequestMethod.ALL
        }, {
            path: config_helper_1.Config.getRevProxy('user/logout'),
            method: common_1.RequestMethod.ALL
        }, {
            path: config_helper_1.Config.getRevProxy('user/phone-prefix'),
            method: common_1.RequestMethod.ALL
        }, {
            path: config_helper_1.Config.getRevProxy('user/forgot-password'),
            method: common_1.RequestMethod.ALL
        }, {
            path: config_helper_1.Config.getRevProxy('frz-sys-blck'),
            method: common_1.RequestMethod.ALL
        }, {
            path: (config_helper_1.Config.get('SYSTEM_DEPLOYMENT') === 'DEVELOPMENT' ? 'storage/deposits/(.*)' : config_helper_1.Config.getRevProxy('storage/deposits/(.*)')),
            method: common_1.RequestMethod.ALL
        }).forRoutes('*');
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            schedule_1.ScheduleModule.forRoot(),
            throttler_1.ThrottlerModule.forRoot([{
                    ttl: 60,
                    limit: 10,
                }]),
            serve_static_1.ServeStaticModule.forRoot({
                rootPath: (0, path_1.join)(__dirname, '..', '/storage'),
                serveRoot: '/storage/',
                serveStaticOptions: {
                    index: false,
                }
            }),
        ],
        controllers: [
            _core_controller_1.CoreController,
            user_management_controller_1.UserManagementController,
            trading_controller_1.TradingController,
            transaction_controller_1.TransactionController,
            fiat_controller_1.FiatController,
            coinmarket_controller_1.CoinMarketController,
        ],
        providers: [
            _core_service_1.CoreService,
            user_management_service_1.UserManagementService,
            trading_service_1.TradingService,
            transaction_service_1.TransactionService,
            fiat_service_1.FiatService,
            coinmarket_service_1.CoinMarketService,
            coinmarket_cron_1.CoinMarketCron,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map