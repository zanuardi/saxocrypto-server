import { CryptoWallet } from "./crypto_wallet";
import { CryptoWalletTransaction } from "./crypto_wallet_transaction";
export declare class CryptocurrencyType {
    coinId: string;
    coinCode: string;
    coinName: string;
    currentUsdRate: number;
    currentIdrRate: number;
    coinmarketcapRawdata: string;
    createdDate: Date;
    createdBy: string;
    modifiedDate: Date;
    modifiedBy: string;
    cryptowallet: CryptoWallet;
    cryptowalletdetail: CryptoWalletTransaction;
}
