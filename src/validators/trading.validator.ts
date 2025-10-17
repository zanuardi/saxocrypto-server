export class GenerateCoinWalletValidator {
    coinCode: string;
    coinId: string;
}


export class TradingCheckoutValidator {
    coinId: string; // butuh ini juga berarti dari fe
    coinCode: string;
    coinNominalExchange: number;
    fiatCurrentcyCheckoutTime: number; // di konversi dari nominal exchange (FIAT dalem IDR)
    tradeType: string; // SELL / BUY 
}

export class CoinWalletDetailValidator {
    cryptoWalletId: string;
    tradingId: string;
}

export class TradingTransactionListValidator {
    category: string; // BUY / SELL / ALL
}

export class TradingInvoiceValidator {
    tradingId: string;
}

export class UpdateWalletBalanceValidator {
    cryptoWalletId: string;
    userId: number;
    adjustment: number; // bisa negatif
    adminNotes: string;
}

export class UserWalletListingValidator {
    userId: number;
}