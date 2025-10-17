import { CoinMarketService } from "src/services/coinmarket.service";
export declare class CoinMarketCron {
    private coinMarketService;
    constructor(coinMarketService: CoinMarketService);
    updateCryptoCoinMarketCapDB(): Promise<void>;
}
