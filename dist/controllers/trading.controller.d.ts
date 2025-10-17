import { Response } from "src/helpers/response.helper";
import { TradingService } from "src/services/trading.service";
import { CoinWalletDetailValidator, TradingCheckoutValidator, TradingInvoiceValidator, UpdateWalletBalanceValidator } from "src/validators/trading.validator";
export declare class TradingController {
    private readonly tradingService;
    constructor(tradingService: TradingService);
    conversion(): Promise<void>;
    getUserCryptoBalance(req: any): Promise<Response>;
    getBalanceDetail(req: any, body: CoinWalletDetailValidator): Promise<Response>;
    exchangeDetail(req: any): Promise<never>;
    exchangeList(req: any): Promise<Response>;
    checkoutTransaction(req: any, body: TradingCheckoutValidator): Promise<Response>;
    commitTrading(req: any, body: TradingCheckoutValidator): Promise<never>;
    getInvoice(req: any, body: TradingInvoiceValidator): Promise<Response>;
    getTradingListAdmin(req: any): Promise<Response>;
    commisionCoin(req: any, body: {
        userId: number;
        coinAmount: number;
    }): Promise<Response>;
    updateCoinWalletBalance(req: any, body: UpdateWalletBalanceValidator): Promise<Response>;
    walletUserList(req: any): Promise<Response>;
}
