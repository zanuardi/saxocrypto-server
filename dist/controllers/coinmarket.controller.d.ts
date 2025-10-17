import { CoinMarketService } from "src/services/coinmarket.service";
export declare class CoinMarketController {
    private coinMarketService;
    constructor(coinMarketService: CoinMarketService);
    updateCoinData(req: any): Promise<import("src/helpers/response.helper").Response>;
}
