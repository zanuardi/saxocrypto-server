import { UserConnection } from "src/helpers/database.helper";
import { CryptoWallet } from "src/models/crypto_wallet";
import { CoinWalletDetailValidator, GenerateCoinWalletValidator, TradingCheckoutValidator, TradingInvoiceValidator, TradingTransactionListValidator, UpdateWalletBalanceValidator } from "src/validators/trading.validator";
import { QueryRunner } from "typeorm";
import { CoinMarketService } from "./coinmarket.service";
import { CryptoWalletTransaction } from "src/models/crypto_wallet_transaction";
import { TransactionService } from "./transaction.service";
import { FiatService } from "./fiat.service";
import { TradingTransaction } from "src/models/trading_transaction";
export declare class TradingService {
    private coinmarketService;
    private transactionService;
    private fiatService;
    constructor(coinmarketService: CoinMarketService, transactionService: TransactionService, fiatService: FiatService);
    createCryptoBalance(conn: UserConnection, queryRunner: QueryRunner, data: GenerateCoinWalletValidator): Promise<string>;
    generateCryotoBalanceId(queryRunner: QueryRunner, coinCode?: string): Promise<string>;
    getUserCryptoBalance(conn: UserConnection): Promise<CryptoWallet[]>;
    getWalletListingByUser(conn: UserConnection): Promise<CryptoWallet[]>;
    getUserCryptoBalanceDetail(conn: UserConnection, data: CoinWalletDetailValidator): Promise<CryptoWalletTransaction[]>;
    checkoutTrading(conn: UserConnection, data: TradingCheckoutValidator): Promise<Message>;
    getExchangeTransaction(conn: UserConnection, data?: TradingTransactionListValidator): Promise<TradingTransaction[]>;
    getExchangeTransactionByAdmin(conn: UserConnection): Promise<TradingTransaction[]>;
    showInvoice(conn: UserConnection, data: TradingInvoiceValidator): Promise<TradingTransaction>;
    commisionTransaction(conn: UserConnection, data: {
        userId: number;
        coinAmount: number;
    }): Promise<Message>;
    updateWalletBalanceByAdmin(conn: UserConnection, data: UpdateWalletBalanceValidator): Promise<void>;
    getWalletDetailByUser(conn: UserConnection, data: UpdateWalletBalanceValidator): Promise<CryptoWallet>;
}
export declare class Message {
    success: boolean;
    message: string;
    tradingId?: string;
}
