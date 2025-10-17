export declare class GenerateCoinWalletValidator {
    coinCode: string;
    coinId: string;
}
export declare class TradingCheckoutValidator {
    coinId: string;
    coinCode: string;
    coinNominalExchange: number;
    fiatCurrentcyCheckoutTime: number;
    tradeType: string;
}
export declare class CoinWalletDetailValidator {
    cryptoWalletId: string;
    tradingId: string;
}
export declare class TradingTransactionListValidator {
    category: string;
}
export declare class TradingInvoiceValidator {
    tradingId: string;
}
export declare class UpdateWalletBalanceValidator {
    cryptoWalletId: string;
    userId: number;
    adjustment: number;
    adminNotes: string;
}
export declare class UserWalletListingValidator {
    userId: number;
}
