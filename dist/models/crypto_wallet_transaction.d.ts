import { CryptoWallet } from "./crypto_wallet";
export declare class CryptoWalletTransaction {
    cryptoWalletId: string;
    tradingId: string;
    userId: number;
    coinAmount: number;
    fiatAmountReceived: number;
    transactionOrder: number;
    walletCashflow: string;
    adminNotes: string;
    createdDate: Date;
    createdBy: string;
    modifiedDate: Date;
    modifiedBy: string;
    cryptoWallet: CryptoWallet;
}
