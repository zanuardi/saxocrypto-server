import { User } from "./user";
import { CryptoWalletTransaction } from "./crypto_wallet_transaction";
import { CryptocurrencyType } from "./cryptocurrency_type";
export declare class CryptoWallet {
    cryptoWalletId: string;
    userId: number;
    coinId: string;
    coinCode: string;
    balance: number;
    createdDate: Date;
    createdBy: string;
    modifiedDate: Date;
    modifiedBy: string;
    user: User;
    walletTransaction: CryptoWalletTransaction;
    walletTransactions: CryptoWalletTransaction[];
    cryptocurrencyType: CryptocurrencyType;
}
