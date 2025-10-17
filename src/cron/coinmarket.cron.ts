import { Injectable } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import { Config } from "src/helpers/config.helper";
import { createConnection } from "src/helpers/database.helper";
import { CoinMarketService } from "src/services/coinmarket.service";


@Injectable()
export class CoinMarketCron  {

    constructor(private coinMarketService: CoinMarketService) {}

    @Cron((Config.get('SYSTEM_DEPLOYMENT') === 'DEVELOPMENT' ? CronExpression.EVERY_5_MINUTES : '0 5 0 * * *'))
    async updateCryptoCoinMarketCapDB() {
        try {
            const connection = await createConnection();
            const result = await this.coinMarketService.getLatestCryptoCurrencyData(connection);
            console.log('success run the cron for coin market');
            console.log(result);

        } catch(error) {
            console.log(error);
            console.log('failed to run the cron');
        }
    }
}