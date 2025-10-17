import { UserConnection } from "src/helpers/database.helper";
export declare class CoinMarketService {
    getCoinAPI(): Promise<any>;
    getLatestCryptoCurrencyData(conn: UserConnection, isCron?: boolean): Promise<void>;
    getIdrFiatValue(coinId: string, coinNominal: number): Promise<any>;
}
export declare class Message {
    success: boolean;
    message: string;
}
