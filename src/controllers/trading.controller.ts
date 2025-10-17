import { Body, Controller, Post, Req, UseGuards } from "@nestjs/common";
import { AdminAuthorizationGuard } from "src/guards/admin-authorization.guard";
import { Config } from "src/helpers/config.helper";
import { createConnection } from "src/helpers/database.helper";
import { Response, responseError, response } from "src/helpers/response.helper";
import { TradingService } from "src/services/trading.service";
import { CoinWalletDetailValidator, TradingCheckoutValidator, TradingInvoiceValidator, UpdateWalletBalanceValidator, UserWalletListingValidator } from "src/validators/trading.validator";


@Controller(Config.getRevProxy('trade'))
export class TradingController {
    constructor(private readonly tradingService: TradingService) {}

    async conversion() {
        
    }

    @Post('coinwallet/getBalances')
    async getUserCryptoBalance(@Req() req) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.tradingService.getUserCryptoBalance(connection);
        
            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @Post('coinwallet/getBalanceDetail')
    async getBalanceDetail(@Req() req, @Body() body: CoinWalletDetailValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.tradingService.getUserCryptoBalanceDetail(connection, body);
            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @Post('exchange-detail') // dipake ?
    async exchangeDetail(@Req() req) {
        try {
            const connection = await createConnection(req.auth);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @Post('exchange-list')
    async exchangeList(@Req() req) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.tradingService.getExchangeTransaction(connection);
            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @Post('commit-exchange')
    async checkoutTransaction(@Req() req, @Body() body: TradingCheckoutValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.tradingService.checkoutTrading(connection, body);
            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @Post('commitTrading')
    async commitTrading(@Req() req, @Body() body: TradingCheckoutValidator) {
        try {
            
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @Post('show-invoice')
    async getInvoice(@Req() req, @Body() body: TradingInvoiceValidator) {
        try {
            const connection = await createConnection();
            const result = await this.tradingService.showInvoice(connection, body);
            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @UseGuards(AdminAuthorizationGuard)
    @Post('exchange-list-admin')
    async getTradingListAdmin(@Req() req) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.tradingService.getExchangeTransactionByAdmin(connection);
            return response('succes', result);
        } catch(error) {
            return responseError(error.message, 500);
        }
    }

    // Commision commit section

    @UseGuards(AdminAuthorizationGuard)
    @Post('commision-commit')
    async commisionCoin(@Req() req, @Body() body: { userId: number; coinAmount: number }) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.tradingService.commisionTransaction(connection, body);
            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @UseGuards(AdminAuthorizationGuard)
    @Post('update-wallet-balance')
    async updateCoinWalletBalance(@Req() req, @Body() body: UpdateWalletBalanceValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.tradingService.updateWalletBalanceByAdmin(connection, body);
            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    // @UseGuards(AdminAuthorizationGuard)
    // @Post('wallet-user-list')
    // async walletUserList(@Req() req, @Body() body: UserWalletListingValidator) {
    //     try {
    //         const connection = await createConnection(req.auth);
    //         const result = await this.tradingService.getWalletListingByUser(connection, body);
    //         return response('success', result);
    //     } catch (error) {
    //         return responseError(error.message, 500);
    //     }
    // }

    @UseGuards(AdminAuthorizationGuard)
    @Post('wallet-user-list')
    async walletUserList(@Req() req) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.tradingService.getWalletListingByUser(connection);
            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }


    // @UseGuards(AdminAuthorizationGuard)
    // @Post('user-wallet-balancedetail')
    // async userWalletCoinDetailAdmin(@Req() req, @Body() body: UpdateWalletBalanceValidator) {
    //     try {
    //         const connection = await createConnection(req.auth);
    //         const result = await this.tradingService.getWalletListingByUser(connection, body);
    //         return response('success', result);
    //     } catch (error) {
    //         return responseError(error.message, 500);
    //     }
    // }




}