import { Body, Controller, Post, Req, UseGuards } from "@nestjs/common";
import { AdminAuthorizationGuard } from "src/guards/admin-authorization.guard";
import { Config } from "src/helpers/config.helper";
import { createConnection } from "src/helpers/database.helper";
import { responseError, response } from "src/helpers/response.helper";
import { CoinMarketService } from "src/services/coinmarket.service";



@Controller(Config.getRevProxy('coinmarket'))
export class CoinMarketController {

    constructor(private coinMarketService: CoinMarketService) {

    }
    
    @UseGuards(AdminAuthorizationGuard)
    @Post('updateCoinData')
    async updateCoinData(@Req() req) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.coinMarketService.getLatestCryptoCurrencyData(connection);
            return response('success', result);
        } catch(error) {
            return responseError(error.message, 500);
        }
    }

}