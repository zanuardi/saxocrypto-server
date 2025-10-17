import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { CoreController } from './controllers/_core.controller';
import { CoreService } from './services/_core.service';
import { AuthMiddleware } from './middlewares/auth.middleware';
import { UserManagementController } from './controllers/user-management.controller';
import { UserManagementService } from './services/user-management.service';
import { TransactionController } from './controllers/transaction.controller';
import { TransactionService } from './services/transaction.service';
import { TradingService } from './services/trading.service';
import { TradingController } from './controllers/trading.controller';
import { FiatController } from './controllers/fiat.controller';
import { FiatService } from './services/fiat.service';
import { CoinMarketService } from './services/coinmarket.service';
import { CoinMarketController } from './controllers/coinmarket.controller';
import { ScheduleModule } from '@nestjs/schedule';
import { CoinMarketCron } from './cron/coinmarket.cron';
import { ThrottlerModule } from '@nestjs/throttler';
import { Config } from './helpers/config.helper';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
// import { SecurityHelper } from './helpers/security.helper';

@Module({
  imports: [
    ScheduleModule.forRoot(),
    ThrottlerModule.forRoot([{
      ttl: 60,
      limit: 10,
    }]),
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', '/storage'),
      serveRoot : '/storage/',
      serveStaticOptions : {
        index : false,
      }
    }),
  ],
  controllers: [
    CoreController,
    UserManagementController,
    TradingController,
    TransactionController,
    FiatController,
    CoinMarketController,
  ],
  providers: [
    CoreService,
    UserManagementService,
    TradingService,
    TransactionService,
    FiatService,
    CoinMarketService,
    CoinMarketCron,
    // SecurityHelper,
  ],
})

export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthMiddleware).exclude({
        path: Config.getRevProxy(''), // sama dengan index server status '/
        //method: RequestMethod.POST,
        method: RequestMethod.ALL,
      },{
        path: Config.getRevProxy('user/registration/number-check'),
        method: RequestMethod.ALL,
      },
      {
        path: Config.getRevProxy('user/registration/user-reg'),
        method: RequestMethod.ALL
      },
      {
        path: Config.getRevProxy('user/login'),
        method: RequestMethod.ALL
      },
      {
        path: Config.getRevProxy('user/logout'),
        method: RequestMethod.ALL
      },
      {
        path : Config.getRevProxy('user/phone-prefix'),
        method: RequestMethod.ALL
      },
      {
        path: Config.getRevProxy('user/forgot-password'),
        method: RequestMethod.ALL
      },
      {
        path: Config.getRevProxy('frz-sys-blck'),
        method: RequestMethod.ALL
      },
      {
        path: (Config.get('SYSTEM_DEPLOYMENT') === 'DEVELOPMENT' ? 'storage/deposits/(.*)' : Config.getRevProxy('storage/deposits/(.*)')),
        method: RequestMethod.ALL
      }
    ).forRoutes('*');
  }
}
