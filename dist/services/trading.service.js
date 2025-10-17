"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Message = exports.TradingService = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment");
const log_helper_1 = require("../helpers/log.helper");
const security_helper_1 = require("../helpers/security.helper");
const crypto_wallet_1 = require("../models/crypto_wallet");
const trading_validator_1 = require("../validators/trading.validator");
const coinmarket_service_1 = require("./coinmarket.service");
const crypto_wallet_transaction_1 = require("../models/crypto_wallet_transaction");
const transaction_service_1 = require("./transaction.service");
const user_fiat_wallet_1 = require("../models/user_fiat_wallet");
const user_fiat_wallet_detail_1 = require("../models/user_fiat_wallet_detail");
const fiat_service_1 = require("./fiat.service");
const trading_transaction_1 = require("../models/trading_transaction");
const cryptocurrency_type_1 = require("../models/cryptocurrency_type");
const user_1 = require("../models/user");
let TradingService = class TradingService {
    constructor(coinmarketService, transactionService, fiatService) {
        this.coinmarketService = coinmarketService;
        this.transactionService = transactionService;
        this.fiatService = fiatService;
    }
    async createCryptoBalance(conn, queryRunner, data) {
        try {
            const newWallet = new crypto_wallet_1.CryptoWallet();
            const walletId = await this.generateCryotoBalanceId(queryRunner, data.coinCode);
            newWallet.cryptoWalletId = walletId;
            newWallet.userId = conn.userId;
            newWallet.coinCode = data.coinCode;
            newWallet.coinId = data.coinId;
            newWallet.balance = 0;
            newWallet.createdDate = moment().toDate();
            newWallet.modifiedDate = moment().toDate();
            newWallet.createdBy = conn.email;
            newWallet.modifiedBy = conn.email;
            await queryRunner.manager.getRepository(crypto_wallet_1.CryptoWallet).createQueryBuilder().insert().values(newWallet).execute();
            return walletId;
        }
        catch (error) {
            await (0, log_helper_1.consoleDebug)(error);
            await queryRunner.rollbackTransaction();
            throw error;
        }
    }
    async generateCryotoBalanceId(queryRunner, coinCode) {
        try {
            const unix = moment().unix();
            const randomNumber = await (0, security_helper_1.randomIntRange)(0, 99999);
            const randomAlphabet = await (0, security_helper_1.getRandomAlphabet)(5, 3, true);
            const hashCap = (await (0, security_helper_1.createSHA256)(randomAlphabet)).substring(0, 5);
            const countData = await queryRunner.manager.getRepository(crypto_wallet_1.CryptoWallet).createQueryBuilder().getCount();
            const finalCode = 'CRW' + unix.toString() + (coinCode ? coinCode : '') + hashCap.substring(0, 7) + countData.toString();
            return finalCode;
        }
        catch (error) {
            throw error;
        }
    }
    async getUserCryptoBalance(conn) {
        try {
            const cryptoWallet = await conn.db.getRepository(crypto_wallet_1.CryptoWallet).createQueryBuilder('c')
                .leftJoinAndMapOne('c.cryptocurrencyType', cryptocurrency_type_1.CryptocurrencyType, 'cryptocurrencyType', 'c.coinId = cryptocurrencyType.coinId')
                .where('c.userId =:id', { id: conn.userId })
                .getMany();
            return cryptoWallet;
        }
        catch (error) {
            throw error;
        }
    }
    async getWalletListingByUser(conn) {
        try {
            const coinWallet = await conn.db
                .getRepository(crypto_wallet_1.CryptoWallet)
                .createQueryBuilder('w')
                .leftJoinAndMapOne('w.t', cryptocurrency_type_1.CryptocurrencyType, 't', 'w.coinId = t.coinId')
                .leftJoinAndMapOne('w.user', user_1.User, 'u', 'w.userId = u.userId')
                .select([
                'w.cryptoWalletId',
                'w.userId',
                'w.coinId',
                'w.coinCode',
                'w.balance',
                'w.modifiedDate',
                't.coinId',
                't.coinCode',
                't.coinName',
                'u.fullName',
            ])
                .getMany();
            return coinWallet;
        }
        catch (error) {
            throw error;
        }
    }
    async getUserCryptoBalanceDetail(conn, data) {
        try {
            const walletCryptoDetail = await conn.db.getRepository(crypto_wallet_transaction_1.CryptoWalletTransaction)
                .createQueryBuilder('d').where('d.tradingId =:t', { t: data.tradingId })
                .getMany();
            return walletCryptoDetail;
        }
        catch (error) {
            throw error;
        }
    }
    async checkoutTrading(conn, data) {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            let cryptoUsrTransaction = '';
            let walletUsrTransaction;
            const fiatValueFromCrypto = data.fiatCurrentcyCheckoutTime;
            const fiatBalance = await queryRunner.manager.getRepository(user_fiat_wallet_1.UserFiatWallet).createQueryBuilder('fiat')
                .where('fiat.userId = :usr', { usr: conn.userId })
                .getOne();
            if (!fiatBalance)
                throw new Error('Tidak dapat melakukan proses pengecekan saldo FIAT IDR. Silahkan coba lagi nanti tau hubungi administrator untuk bantuan');
            const existCryptoBalance = await queryRunner.manager.getRepository(crypto_wallet_1.CryptoWallet).createQueryBuilder('cryptowallet')
                .where('cryptowallet.userId =:usr', { usr: conn.userId })
                .andWhere('cryptowallet.coinId =:coid', { coid: data.coinId })
                .getOne();
            if (!existCryptoBalance) {
                const createBalanceParam = new trading_validator_1.GenerateCoinWalletValidator();
                createBalanceParam.coinCode = data.coinCode;
                createBalanceParam.coinId = data.coinId;
                cryptoUsrTransaction = await this.createCryptoBalance(conn, queryRunner, createBalanceParam);
                walletUsrTransaction = await queryRunner.manager.getRepository(crypto_wallet_1.CryptoWallet).createQueryBuilder('cw')
                    .where('cw.cryptoWalletId =:d', { d: cryptoUsrTransaction })
                    .getOne();
            }
            else {
                cryptoUsrTransaction = existCryptoBalance.cryptoWalletId;
                walletUsrTransaction = existCryptoBalance;
            }
            if (data.tradeType === 'BUY') {
                const balanceFiatRemaining = fiatBalance.balance - fiatValueFromCrypto;
                if (balanceFiatRemaining < 0) {
                    throw new Error('Saldo anda tidak cukup ketika waktu checkout. Pembelian anda di batalkan!');
                }
                else {
                    fiatBalance.balance = balanceFiatRemaining;
                    const transactionCrypto = new trading_transaction_1.TradingTransaction();
                    const tradingIdGenerate = await this.transactionService.createTransactionId(conn, queryRunner, "TRD");
                    transactionCrypto.tradingId = tradingIdGenerate;
                    transactionCrypto.userId = conn.userId;
                    transactionCrypto.coinAmount = data.coinNominalExchange;
                    transactionCrypto.fiatAmountConverted = fiatValueFromCrypto;
                    transactionCrypto.coinId = data.coinId;
                    transactionCrypto.type = 'BUY';
                    transactionCrypto.createdDate = moment().toDate();
                    transactionCrypto.modifiedDate = moment().toDate();
                    transactionCrypto.createdBy = conn.email;
                    transactionCrypto.modifiedBy = conn.email;
                    await queryRunner.manager.getRepository(trading_transaction_1.TradingTransaction).createQueryBuilder().insert().values(transactionCrypto).execute();
                    await queryRunner.manager.getTreeRepository(user_fiat_wallet_1.UserFiatWallet).createQueryBuilder().update().set({
                        balance: balanceFiatRemaining
                    }).where('fiatWalletId =:idf', { idf: fiatBalance.fiatWalletId }).execute();
                    const fiatBalanceDtl = new user_fiat_wallet_detail_1.UserFiatWalletDetail();
                    const totalCount = await this.fiatService.getLatestOrderFiatWalletDetail(queryRunner, fiatBalance.fiatWalletId);
                    fiatBalanceDtl.fiatWalletId = fiatBalance.fiatWalletId;
                    fiatBalanceDtl.nominalAmount = fiatValueFromCrypto;
                    fiatBalanceDtl.transactionNumber = tradingIdGenerate;
                    fiatBalanceDtl.transactionOrder = totalCount;
                    fiatBalanceDtl.remark = 'Trading buy Cryptocurrency from trading id: ' + tradingIdGenerate;
                    fiatBalanceDtl.nominalFlow = 'OUT';
                    fiatBalanceDtl.createdBy = conn.email;
                    fiatBalanceDtl.modifiedBy = conn.email;
                    fiatBalanceDtl.createdDate = moment().toDate();
                    fiatBalanceDtl.modifiedDate = moment().toDate();
                    await queryRunner.manager.getRepository(user_fiat_wallet_detail_1.UserFiatWalletDetail).createQueryBuilder().insert().values(fiatBalanceDtl).execute();
                    const finalNetBalanceCryptoWallet = walletUsrTransaction.balance + data.coinNominalExchange;
                    walletUsrTransaction.balance = finalNetBalanceCryptoWallet;
                    walletUsrTransaction.modifiedBy = conn.email;
                    walletUsrTransaction.modifiedDate = moment().toDate();
                    await queryRunner.manager.getRepository(crypto_wallet_1.CryptoWallet).createQueryBuilder().update().set(walletUsrTransaction)
                        .where('cryptoWalletId =:cryptoid', { cryptoid: cryptoUsrTransaction }).execute();
                    const transCount = await queryRunner.manager.getRepository(crypto_wallet_transaction_1.CryptoWalletTransaction).createQueryBuilder('t').where('t.cryptoWalletId =:idw', { idw: cryptoUsrTransaction })
                        .andWhere('t.userId = :idz', { idz: conn.userId })
                        .orderBy('t.transactionOrder', 'DESC')
                        .getOne();
                    const cryptoBalanceDtl = new crypto_wallet_transaction_1.CryptoWalletTransaction();
                    cryptoBalanceDtl.cryptoWalletId = cryptoUsrTransaction;
                    cryptoBalanceDtl.userId = conn.userId;
                    cryptoBalanceDtl.tradingId = tradingIdGenerate;
                    cryptoBalanceDtl.transactionOrder = (transCount?.transactionOrder ? transCount.transactionOrder : 0) + 1;
                    cryptoBalanceDtl.coinAmount = data.coinNominalExchange;
                    cryptoBalanceDtl.walletCashflow = 'IN';
                    cryptoBalanceDtl.fiatAmountReceived = fiatValueFromCrypto;
                    cryptoBalanceDtl.createdDate = moment().toDate();
                    cryptoBalanceDtl.modifiedDate = moment().toDate();
                    cryptoBalanceDtl.createdBy = conn.email;
                    cryptoBalanceDtl.modifiedBy = conn.email;
                    await queryRunner.manager.getRepository(crypto_wallet_transaction_1.CryptoWalletTransaction).createQueryBuilder().insert().values(cryptoBalanceDtl).execute();
                    result.tradingId = tradingIdGenerate;
                }
            }
            else if (data.tradeType === 'SELL') {
                if ((walletUsrTransaction.balance - data.coinNominalExchange) < 0)
                    throw new Error('Crypto Currency anda tidak cukup untuk melakukan trading jual atau sell!');
                const transactionCrypto = new trading_transaction_1.TradingTransaction();
                const tradingIdGenerate = await this.transactionService.createTransactionId(conn, queryRunner, "TRD");
                transactionCrypto.tradingId = tradingIdGenerate;
                transactionCrypto.userId = conn.userId;
                transactionCrypto.coinAmount = data.coinNominalExchange;
                transactionCrypto.coinId = data.coinId;
                transactionCrypto.fiatAmountConverted = fiatValueFromCrypto;
                transactionCrypto.type = 'SELL';
                transactionCrypto.createdDate = moment().toDate();
                transactionCrypto.modifiedDate = moment().toDate();
                transactionCrypto.createdBy = conn.email;
                transactionCrypto.modifiedBy = conn.email;
                await queryRunner.manager.getRepository(trading_transaction_1.TradingTransaction).createQueryBuilder().insert().values(transactionCrypto).execute();
                const balanceFiatSell = fiatBalance.balance + fiatValueFromCrypto;
                await queryRunner.manager.getTreeRepository(user_fiat_wallet_1.UserFiatWallet).createQueryBuilder().update().set({
                    balance: balanceFiatSell
                }).where('fiatWalletId =:idf', { idf: fiatBalance.fiatWalletId }).execute();
                const fiatBalanceDtl = new user_fiat_wallet_detail_1.UserFiatWalletDetail();
                const totalCount = await this.fiatService.getLatestOrderFiatWalletDetail(queryRunner, fiatBalance.fiatWalletId);
                fiatBalanceDtl.fiatWalletId = fiatBalance.fiatWalletId;
                fiatBalanceDtl.nominalAmount = fiatValueFromCrypto;
                fiatBalanceDtl.transactionNumber = tradingIdGenerate;
                fiatBalanceDtl.transactionOrder = totalCount;
                fiatBalanceDtl.remark = 'Trading Sell exchange Cryptocurrency from trading id: ' + tradingIdGenerate;
                fiatBalanceDtl.nominalFlow = 'IN';
                fiatBalanceDtl.createdBy = conn.email;
                fiatBalanceDtl.modifiedBy = conn.email;
                fiatBalanceDtl.createdDate = moment().toDate();
                fiatBalanceDtl.modifiedDate = moment().toDate();
                await queryRunner.manager.getRepository(user_fiat_wallet_detail_1.UserFiatWalletDetail).createQueryBuilder().insert().values(fiatBalanceDtl).execute();
                const finalNetBalanceCryptoWallet = walletUsrTransaction.balance - data.coinNominalExchange;
                walletUsrTransaction.balance = finalNetBalanceCryptoWallet;
                walletUsrTransaction.modifiedBy = conn.email;
                walletUsrTransaction.modifiedDate = moment().toDate();
                await queryRunner.manager.getRepository(crypto_wallet_1.CryptoWallet).createQueryBuilder().update().set(walletUsrTransaction)
                    .where('cryptoWalletId =:cryptoid', { cryptoid: cryptoUsrTransaction }).execute();
                const transCount = await queryRunner.manager.getRepository(crypto_wallet_transaction_1.CryptoWalletTransaction).createQueryBuilder('t').where('t.cryptoWalletId =:idw', { idw: cryptoUsrTransaction })
                    .andWhere('t.userId = :idz', { idz: conn.userId })
                    .orderBy('t.transactionOrder', 'DESC')
                    .getOne();
                const cryptoBalanceDtl = new crypto_wallet_transaction_1.CryptoWalletTransaction();
                cryptoBalanceDtl.cryptoWalletId = cryptoUsrTransaction;
                cryptoBalanceDtl.tradingId = tradingIdGenerate;
                cryptoBalanceDtl.userId = conn.userId;
                cryptoBalanceDtl.transactionOrder = (transCount?.transactionOrder ? transCount.transactionOrder : 0) + 1;
                cryptoBalanceDtl.coinAmount = data.coinNominalExchange;
                cryptoBalanceDtl.walletCashflow = 'OUT';
                cryptoBalanceDtl.fiatAmountReceived = fiatValueFromCrypto;
                cryptoBalanceDtl.createdDate = moment().toDate();
                cryptoBalanceDtl.modifiedDate = moment().toDate();
                cryptoBalanceDtl.modifiedBy = conn.email;
                cryptoBalanceDtl.createdBy = conn.email;
                await queryRunner.manager.getRepository(crypto_wallet_transaction_1.CryptoWalletTransaction).createQueryBuilder().insert().values(cryptoBalanceDtl).execute();
                result.tradingId = tradingIdGenerate;
            }
            result.success = true;
            result.message = 'Success trading -> ' + data.tradeType;
            await queryRunner.commitTransaction();
            return result;
        }
        catch (error) {
            await (0, log_helper_1.consoleDebug)(error);
            await queryRunner.rollbackTransaction();
            throw error;
        }
        finally {
            queryRunner.release();
        }
    }
    async getExchangeTransaction(conn, data) {
        try {
            const tradingTransactions = await conn.db.getRepository(trading_transaction_1.TradingTransaction).createQueryBuilder('t')
                .leftJoinAndMapOne('t.cryptocurrencyType', cryptocurrency_type_1.CryptocurrencyType, 'cryptocurrencyType', 't.coinId = cryptocurrencyType.coinId')
                .where('t.userId =:usrid', { usrid: conn.userId })
                .andWhere('t.type !=:type', { type: 'COMM' })
                .getMany();
            return tradingTransactions;
        }
        catch (error) {
            throw error;
        }
    }
    async getExchangeTransactionByAdmin(conn) {
        try {
            const tradingTransactions = await conn.db.getRepository(trading_transaction_1.TradingTransaction).createQueryBuilder('t')
                .leftJoinAndMapOne('t.cryptocurrencyType', cryptocurrency_type_1.CryptocurrencyType, 'cryptocurrencyType', 't.coinId = cryptocurrencyType.coinId')
                .getMany();
            return tradingTransactions;
        }
        catch (error) {
            throw error;
        }
    }
    async showInvoice(conn, data) {
        try {
            const tradingTransaction = await conn.db.getRepository(trading_transaction_1.TradingTransaction).createQueryBuilder('t')
                .leftJoinAndMapOne('t.cryptocurrencyType', cryptocurrency_type_1.CryptocurrencyType, 'cryptocurrencyType', 't.coinId = cryptocurrencyType.coinId')
                .where('t.userId =:usrid', { usrid: conn.userId })
                .getOne();
            return tradingTransaction;
        }
        catch (error) {
            throw error;
        }
    }
    async commisionTransaction(conn, data) {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            let cryptoUsrTransaction = '';
            const user = await queryRunner.manager.getRepository(user_1.User)
                .createQueryBuilder('user')
                .where('user.userId = :userId', { userId: data.userId })
                .andWhere('user.roleId = :roleId', { roleId: 1 })
                .getOne();
            if (!user) {
                throw new Error('User not found or does not have the required role to receive coins');
            }
            const coinData = await queryRunner.manager.getRepository(cryptocurrency_type_1.CryptocurrencyType)
                .createQueryBuilder('crypto')
                .where('crypto.coinId = :coinId', { coinId: "825" })
                .getOne();
            if (!coinData)
                throw new Error('Coin not found in the system');
            const coinNominalExchange = data.coinAmount;
            const fiatCurrentValue = coinData.currentIdrRate * coinNominalExchange;
            const existCryptoBalance = await queryRunner.manager.getRepository(crypto_wallet_1.CryptoWallet)
                .createQueryBuilder('cryptowallet')
                .where('cryptowallet.userId = :usrId', { usrId: data.userId })
                .andWhere('cryptowallet.coinId = :coinId', { coinId: "825" })
                .getOne();
            let walletUsrTransaction;
            if (!existCryptoBalance) {
                cryptoUsrTransaction = await this.generateCryotoBalanceId(queryRunner, coinData.coinCode);
                const newWallet = new crypto_wallet_1.CryptoWallet();
                newWallet.userId = data.userId;
                newWallet.cryptoWalletId = cryptoUsrTransaction;
                newWallet.coinId = "825";
                newWallet.coinCode = coinData.coinCode;
                newWallet.balance = coinNominalExchange;
                newWallet.createdBy = conn.email;
                newWallet.createdDate = moment().toDate();
                newWallet.modifiedBy = conn.email;
                newWallet.modifiedDate = moment().toDate();
                await queryRunner.manager.save(newWallet);
                walletUsrTransaction = newWallet;
            }
            else {
                walletUsrTransaction = existCryptoBalance;
                walletUsrTransaction.balance += coinNominalExchange;
                walletUsrTransaction.modifiedBy = conn.email;
                walletUsrTransaction.modifiedDate = moment().toDate();
                cryptoUsrTransaction = existCryptoBalance.cryptoWalletId;
                await queryRunner.manager.save(walletUsrTransaction);
            }
            const transactionCrypto = new trading_transaction_1.TradingTransaction();
            const tradingIdGenerate = await this.transactionService.createTransactionId(conn, queryRunner, "TRD");
            transactionCrypto.tradingId = tradingIdGenerate;
            transactionCrypto.userId = data.userId;
            transactionCrypto.coinAmount = coinNominalExchange;
            transactionCrypto.coinId = "825";
            transactionCrypto.fiatAmountConverted = fiatCurrentValue;
            transactionCrypto.type = 'COMM';
            transactionCrypto.createdBy = conn.email;
            transactionCrypto.createdDate = moment().toDate();
            await queryRunner.manager.save(transactionCrypto);
            const transCount = await queryRunner.manager.getRepository(crypto_wallet_transaction_1.CryptoWalletTransaction).createQueryBuilder('t').where('t.cryptoWalletId =:idw', { idw: cryptoUsrTransaction })
                .andWhere('t.userId = :idz', { idz: conn.userId })
                .orderBy('t.transactionOrder', 'DESC')
                .getOne();
            const cryptoBalanceDtl = new crypto_wallet_transaction_1.CryptoWalletTransaction();
            cryptoBalanceDtl.cryptoWalletId = walletUsrTransaction.cryptoWalletId;
            cryptoBalanceDtl.userId = data.userId;
            cryptoBalanceDtl.tradingId = tradingIdGenerate;
            cryptoBalanceDtl.transactionOrder = (transCount?.transactionOrder ? transCount.transactionOrder : 0) + 1;
            cryptoBalanceDtl.coinAmount = coinNominalExchange;
            cryptoBalanceDtl.walletCashflow = 'IN';
            cryptoBalanceDtl.fiatAmountReceived = fiatCurrentValue;
            cryptoBalanceDtl.createdBy = conn.email;
            cryptoBalanceDtl.createdDate = moment().toDate();
            await queryRunner.manager.save(cryptoBalanceDtl);
            result.success = true;
            result.message = `Berhasil memberikan ${coinData.coinName} (${coinNominalExchange} coin) to userId ${data.userId}`;
            result.tradingId = tradingIdGenerate;
            await queryRunner.commitTransaction();
            return result;
        }
        catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async updateWalletBalanceByAdmin(conn, data) {
        const queryRunner = await conn.db.createQueryRunner();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            const walletBalanceDb = await queryRunner.manager.getRepository(crypto_wallet_1.CryptoWallet).createQueryBuilder('w').
                where('w.cryptoWalletId =:id', { id: data.cryptoWalletId })
                .andWhere('w.userId =:usr', { usr: data.userId })
                .getOne();
            if (!walletBalanceDb)
                throw new Error('Wallet User tidak ditemukan!');
            walletBalanceDb.balance = walletBalanceDb.balance + (data.adjustment);
            walletBalanceDb.modifiedBy = conn.email + '- admin';
            walletBalanceDb.modifiedDate = moment().toDate();
            const transCount = await queryRunner.manager.getRepository(crypto_wallet_transaction_1.CryptoWalletTransaction).createQueryBuilder('t').where('t.cryptoWalletId =:idw', { idw: walletBalanceDb.cryptoWalletId })
                .andWhere('t.userId = :idz', { idz: data.userId })
                .orderBy('t.transactionOrder', 'DESC')
                .getOne();
            const adjustmentDetail = new crypto_wallet_transaction_1.CryptoWalletTransaction();
            const tradingIdGenerate = await this.transactionService.createTransactionId(conn, queryRunner, "TRD");
            adjustmentDetail.cryptoWalletId = walletBalanceDb.cryptoWalletId;
            adjustmentDetail.userId = data.userId;
            adjustmentDetail.tradingId = 'ADMIN-' + tradingIdGenerate;
            adjustmentDetail.transactionOrder = (transCount?.transactionOrder ? transCount.transactionOrder : 0) + 1;
            adjustmentDetail.coinAmount = data.adjustment;
            adjustmentDetail.walletCashflow = data.adjustment < 0 ? 'OUT' : 'IN';
            adjustmentDetail.fiatAmountReceived = 0;
            adjustmentDetail.adminNotes = data.adminNotes;
            adjustmentDetail.createdDate = moment().toDate();
            adjustmentDetail.modifiedDate = moment().toDate();
            adjustmentDetail.createdBy = conn.email + ' - Admin';
            adjustmentDetail.modifiedBy = conn.email + ' - Admin';
            await queryRunner.manager.getRepository(crypto_wallet_1.CryptoWallet).createQueryBuilder().update().set(walletBalanceDb).where('cryptoWalletId = :wid', { wid: walletBalanceDb.cryptoWalletId }).execute();
            await queryRunner.manager.getRepository(crypto_wallet_transaction_1.CryptoWalletTransaction).createQueryBuilder().insert().values(adjustmentDetail).execute();
            await queryRunner.commitTransaction();
        }
        catch (error) {
            await (0, log_helper_1.consoleDebug)(error);
            await queryRunner.rollbackTransaction();
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async getWalletDetailByUser(conn, data) {
        try {
            const walletBalanceDb = await conn.db.getRepository(crypto_wallet_1.CryptoWallet).createQueryBuilder('w').
                where('w.cryptoWalletId =:id', { id: data.cryptoWalletId })
                .andWhere('w.userId =:usr', { usr: data.userId })
                .getOne();
            if (!walletBalanceDb)
                throw new Error('Wallet User tidak ditemukan!');
            return walletBalanceDb;
        }
        catch (error) {
            throw error;
        }
    }
};
exports.TradingService = TradingService;
exports.TradingService = TradingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [coinmarket_service_1.CoinMarketService,
        transaction_service_1.TransactionService,
        fiat_service_1.FiatService])
], TradingService);
class Message {
}
exports.Message = Message;
//# sourceMappingURL=trading.service.js.map