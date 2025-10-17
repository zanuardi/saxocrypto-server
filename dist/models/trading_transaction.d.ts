import { CryptoWalletTransaction } from "./crypto_wallet_transaction";
import { CryptocurrencyType } from "./cryptocurrency_type";
export declare class TradingTransaction {
    tradingId: string;
    userId: number;
    coinId: string;
    coinAmount: number;
    fiatAmountConverted: number;
    type: string;
    createdDate: Date;
    createdBy: string;
    modifiedDate: Date;
    modifiedBy: string;
    cryptoWalletTransaction: CryptoWalletTransaction;
    cryptoWalletTransactions: CryptoWalletTransaction[];
    cryptocurrencyType: CryptocurrencyType;
}
