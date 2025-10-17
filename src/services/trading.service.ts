import { Injectable } from "@nestjs/common";
import axios from "axios";
import * as moment from "moment";
import { UserConnection } from "src/helpers/database.helper";
import { consoleDebug } from "src/helpers/log.helper";
import { createSHA256, getRandomAlphabet, randomIntRange } from "src/helpers/security.helper";
import { CryptoWallet } from "src/models/crypto_wallet";
import { CoinWalletDetailValidator, GenerateCoinWalletValidator, TradingCheckoutValidator, TradingInvoiceValidator, TradingTransactionListValidator, UpdateWalletBalanceValidator, UserWalletListingValidator } from "src/validators/trading.validator";
import { QueryRunner } from "typeorm";
import { CoinMarketService } from "./coinmarket.service";
import { CryptoWalletTransaction } from "src/models/crypto_wallet_transaction";
import { TransactionService } from "./transaction.service";
import { TransactionWorkflow } from "src/helpers/tansaction-workflow.helper";
import { UserFiatWallet } from "src/models/user_fiat_wallet";
import { UserFiatWalletDetail } from "src/models/user_fiat_wallet_detail";
import { FiatService } from "./fiat.service";
import { TradingTransaction } from "src/models/trading_transaction";
import { CryptocurrencyType } from "src/models/cryptocurrency_type";
import { User } from "src/models/user";
import { query } from "express";

@Injectable()
export class TradingService {


    constructor(
        private coinmarketService: CoinMarketService,
        private transactionService: TransactionService,
        private fiatService: FiatService,
    ) {}

    async createCryptoBalance(conn: UserConnection, queryRunner: QueryRunner, data: GenerateCoinWalletValidator): Promise<string> {
        try {
            // apa diinisialisasi aja apa gimana ?
            
            const newWallet = new CryptoWallet();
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

            await queryRunner.manager.getRepository(CryptoWallet).createQueryBuilder().insert().values(newWallet).execute();

            return walletId;

        } catch (error) {
            await consoleDebug(error);
            await queryRunner.rollbackTransaction();
            throw error;
        }
    }

    async generateCryotoBalanceId(queryRunner: QueryRunner, coinCode?: string) {
        try {
            const unix = moment().unix();
            const randomNumber = await randomIntRange(0, 99999);
            const randomAlphabet = await getRandomAlphabet(5,3, true);
            const hashCap = (await createSHA256(randomAlphabet)).substring(0,5);

            const countData = await queryRunner.manager.getRepository(CryptoWallet).createQueryBuilder().getCount();
            const finalCode = 'CRW' + unix.toString() + (coinCode ? coinCode : '') + hashCap.substring(0,7) + countData.toString();
            
            return finalCode
        } catch (error) {
            throw error;
        }
    }

    async getUserCryptoBalance(conn: UserConnection) {
        try {
            const cryptoWallet = await conn.db.getRepository(CryptoWallet).createQueryBuilder('c')
            .leftJoinAndMapOne('c.cryptocurrencyType', CryptocurrencyType, 'cryptocurrencyType', 'c.coinId = cryptocurrencyType.coinId')
            .where('c.userId =:id', {id : conn.userId})
            .getMany();

            return cryptoWallet;
        } catch(error) {
            throw error;
        }
    }

    async getWalletListingByUser(conn: UserConnection) {
        try {
            const coinWallet = await conn.db
                .getRepository(CryptoWallet)
                .createQueryBuilder('w')
                .leftJoinAndMapOne(
                    'w.t',
                    CryptocurrencyType,
                    't',
                    'w.coinId = t.coinId'
                )
                // join data user
                .leftJoinAndMapOne(
                    'w.user',
                    User,
                    'u',
                    'w.userId = u.userId'
                )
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
                    // nambah fullName aja di sini
                    'u.fullName',
                ])
                .getMany();

            return coinWallet;
        } catch (error) {
            throw error;
        }
    }



    async getUserCryptoBalanceDetail(conn: UserConnection, data: CoinWalletDetailValidator) {
        try {
            const walletCryptoDetail = await conn.db.getRepository(CryptoWalletTransaction)
            // .createQueryBuilder('d').where('d.cryptoWalletId =:t', {t : data.cryptoWalletId})
            .createQueryBuilder('d').where('d.tradingId =:t', {t : data.tradingId})
            .getMany();

            return walletCryptoDetail;
        } catch(error) {
            throw error;
        }
    }

    async checkoutTrading(conn: UserConnection, data: TradingCheckoutValidator): Promise<Message> {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            let cryptoUsrTransaction = '';
            let walletUsrTransaction: CryptoWallet;

            
            // const fiatValueFromCrypto = await this.coinmarketService.getIdrFiatValue(data.coinId, data.coinNominalExchange); // mau pake proses ini? nanti itu dari FE katanya
            const fiatValueFromCrypto = data.fiatCurrentcyCheckoutTime; // dari FE dalam IDR

            // cek crypto balance kalau belum ada buat

            const fiatBalance = await queryRunner.manager.getRepository(UserFiatWallet).createQueryBuilder('fiat')
            .where('fiat.userId = :usr', {usr : conn.userId})
            .getOne();

            if (!fiatBalance) throw new Error('Tidak dapat melakukan proses pengecekan saldo FIAT IDR. Silahkan coba lagi nanti tau hubungi administrator untuk bantuan');

            const existCryptoBalance = await queryRunner.manager.getRepository(CryptoWallet).createQueryBuilder('cryptowallet')
            .where('cryptowallet.userId =:usr', {usr : conn.userId} )
            //.andWhere('cryptowallet.coinCode =:coincode', {coincode : data.coinCode })
            .andWhere('cryptowallet.coinId =:coid', {coid : data.coinId })
            .getOne();

            if (!existCryptoBalance) {
                const createBalanceParam = new GenerateCoinWalletValidator();
                createBalanceParam.coinCode = data.coinCode;
                createBalanceParam.coinId = data.coinId;
                cryptoUsrTransaction = await this.createCryptoBalance(conn, queryRunner, createBalanceParam);

                walletUsrTransaction = await queryRunner.manager.getRepository(CryptoWallet).createQueryBuilder('cw')
                .where('cw.cryptoWalletId =:d', {d : cryptoUsrTransaction})
                .getOne();


            } else {
                cryptoUsrTransaction = existCryptoBalance.cryptoWalletId;
                walletUsrTransaction = existCryptoBalance;
            }

            if (data.tradeType === 'BUY') {
                // better cek validasi lagi cukup apa nggak

                const balanceFiatRemaining = fiatBalance.balance - fiatValueFromCrypto;

                if (balanceFiatRemaining < 0) {
                    throw new Error('Saldo anda tidak cukup ketika waktu checkout. Pembelian anda di batalkan!');
                } else {
                    fiatBalance.balance = balanceFiatRemaining;

                    // buat transaksi untuk wallet coin general dulu

                    const transactionCrypto = new TradingTransaction();

                    const tradingIdGenerate = await this.transactionService.createTransactionId(conn, queryRunner, TransactionWorkflow.TYPE_TRADE);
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

                    await queryRunner.manager.getRepository(TradingTransaction).createQueryBuilder().insert().values(transactionCrypto).execute();

                    await queryRunner.manager.getTreeRepository(UserFiatWallet).createQueryBuilder().update().set({
                        balance : balanceFiatRemaining
                    }).where('fiatWalletId =:idf', {idf : fiatBalance.fiatWalletId}).execute();

                    const fiatBalanceDtl = new UserFiatWalletDetail();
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

                    await queryRunner.manager.getRepository(UserFiatWalletDetail).createQueryBuilder().insert().values(fiatBalanceDtl).execute();

                    const finalNetBalanceCryptoWallet = walletUsrTransaction.balance + data.coinNominalExchange;
                    walletUsrTransaction.balance = finalNetBalanceCryptoWallet;
                    walletUsrTransaction.modifiedBy = conn.email;
                    walletUsrTransaction.modifiedDate = moment().toDate();
    
                    await queryRunner.manager.getRepository(CryptoWallet).createQueryBuilder().update().set(walletUsrTransaction)
                    .where('cryptoWalletId =:cryptoid', {cryptoid : cryptoUsrTransaction}).execute();

                    // process detail crypto balance
                    const transCount = await queryRunner.manager.getRepository(CryptoWalletTransaction).createQueryBuilder('t').where('t.cryptoWalletId =:idw', {idw : cryptoUsrTransaction })
                    .andWhere('t.userId = :idz', {idz : conn.userId })
                    .orderBy('t.transactionOrder', 'DESC')
                    .getOne();

                    const cryptoBalanceDtl = new CryptoWalletTransaction();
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

                    await queryRunner.manager.getRepository(CryptoWalletTransaction).createQueryBuilder().insert().values(cryptoBalanceDtl).execute()
                    result.tradingId = tradingIdGenerate;
                    
                }
            } else if (data.tradeType === 'SELL') {

                if ((walletUsrTransaction.balance - data.coinNominalExchange) < 0) throw new Error('Crypto Currency anda tidak cukup untuk melakukan trading jual atau sell!');

                const transactionCrypto = new TradingTransaction();

                const tradingIdGenerate = await this.transactionService.createTransactionId(conn, queryRunner, TransactionWorkflow.TYPE_TRADE);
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

                await queryRunner.manager.getRepository(TradingTransaction).createQueryBuilder().insert().values(transactionCrypto).execute();

                const balanceFiatSell = fiatBalance.balance + fiatValueFromCrypto;

                await queryRunner.manager.getTreeRepository(UserFiatWallet).createQueryBuilder().update().set({
                    balance: balanceFiatSell
                }).where('fiatWalletId =:idf', { idf: fiatBalance.fiatWalletId }).execute();

                const fiatBalanceDtl = new UserFiatWalletDetail();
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

                await queryRunner.manager.getRepository(UserFiatWalletDetail).createQueryBuilder().insert().values(fiatBalanceDtl).execute();

                const finalNetBalanceCryptoWallet = walletUsrTransaction.balance - data.coinNominalExchange;
                walletUsrTransaction.balance = finalNetBalanceCryptoWallet;
                walletUsrTransaction.modifiedBy = conn.email;
                walletUsrTransaction.modifiedDate = moment().toDate();

                await queryRunner.manager.getRepository(CryptoWallet).createQueryBuilder().update().set(walletUsrTransaction)
                    .where('cryptoWalletId =:cryptoid', { cryptoid: cryptoUsrTransaction }).execute();

                // process detail crypto balance
                const transCount = await queryRunner.manager.getRepository(CryptoWalletTransaction).createQueryBuilder('t').where('t.cryptoWalletId =:idw', { idw: cryptoUsrTransaction })
                    .andWhere('t.userId = :idz', { idz: conn.userId })
                    .orderBy('t.transactionOrder', 'DESC')
                    .getOne();

                const cryptoBalanceDtl = new CryptoWalletTransaction();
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

                await queryRunner.manager.getRepository(CryptoWalletTransaction).createQueryBuilder().insert().values(cryptoBalanceDtl).execute();

                result.tradingId = tradingIdGenerate;


            }

            result.success = true;
            result.message = 'Success trading -> ' + data.tradeType;

            await queryRunner.commitTransaction();

            return result;

        } catch (error) {
            await consoleDebug(error);
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            queryRunner.release();
        }
    }

    async getExchangeTransaction(conn: UserConnection, data?: TradingTransactionListValidator) {
        try {
            // ini mo gimana ini ? valuenya disimpen di backend dulu apa gimana id nya
            const tradingTransactions = await conn.db.getRepository(TradingTransaction).createQueryBuilder('t')
            .leftJoinAndMapOne('t.cryptocurrencyType', CryptocurrencyType, 'cryptocurrencyType', 't.coinId = cryptocurrencyType.coinId')
            .where('t.userId =:usrid', {usrid : conn.userId})
            .andWhere('t.type !=:type', {type : 'COMM'})
            .getMany();

            return tradingTransactions;
        } catch (error) {
            throw error;
        }
    }

    async getExchangeTransactionByAdmin(conn: UserConnection) {
        try {
            // ini mo gimana ini ? valuenya disimpen di backend dulu apa gimana id nya
            const tradingTransactions = await conn.db.getRepository(TradingTransaction).createQueryBuilder('t')
            .leftJoinAndMapOne('t.cryptocurrencyType', CryptocurrencyType, 'cryptocurrencyType', 't.coinId = cryptocurrencyType.coinId')
            .getMany();

            return tradingTransactions;
        } catch (error) {
            throw error;
        }
    }

    // apabila digunakan sesuai prototype
    async showInvoice(conn: UserConnection, data: TradingInvoiceValidator) {
        try {
            const tradingTransaction = await conn.db.getRepository(TradingTransaction).createQueryBuilder('t')
            .leftJoinAndMapOne('t.cryptocurrencyType', CryptocurrencyType, 'cryptocurrencyType', 't.coinId = cryptocurrencyType.coinId')
            .where('t.userId =:usrid', {usrid : conn.userId})
            .getOne();

            return tradingTransaction;
        } catch (error) {
            throw error;
        }
    }

    
    // Commision commit section

    async commisionTransaction(
        conn: UserConnection,
        data: { userId: number; coinAmount: number }
    ): Promise<Message> {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();

        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            let cryptoUsrTransaction: string = '';

            // ini buat checking khusus YMMA (Yang Member Member Aja)
            const user = await queryRunner.manager.getRepository(User)
                .createQueryBuilder('user')
                .where('user.userId = :userId', { userId: data.userId })
                .andWhere('user.roleId = :roleId', { roleId: 1 })
                .getOne();

            if (!user) {
                throw new Error('User not found or does not have the required role to receive coins');
            }

            // ambil data coin
            const coinData = await queryRunner.manager.getRepository(CryptocurrencyType)
                .createQueryBuilder('crypto')
                .where('crypto.coinId = :coinId', { coinId: "825" }) // khusus data usdt
                .getOne();

            if (!coinData) throw new Error('Coin not found in the system');

            const coinNominalExchange = data.coinAmount;
            const fiatCurrentValue = coinData.currentIdrRate * coinNominalExchange;

            // fetch wallet per user
            const existCryptoBalance = await queryRunner.manager.getRepository(CryptoWallet)
                .createQueryBuilder('cryptowallet')
                .where('cryptowallet.userId = :usrId', { usrId: data.userId })
                .andWhere('cryptowallet.coinId = :coinId', { coinId: "825" }) // khusus data usdt
                .getOne();


            let walletUsrTransaction: CryptoWallet;

            if (!existCryptoBalance) {
                cryptoUsrTransaction = await this.generateCryotoBalanceId(queryRunner, coinData.coinCode);
                const newWallet = new CryptoWallet();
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
            } else {
                walletUsrTransaction = existCryptoBalance;
                walletUsrTransaction.balance += coinNominalExchange;
                walletUsrTransaction.modifiedBy = conn.email;
                walletUsrTransaction.modifiedDate = moment().toDate();
                cryptoUsrTransaction = existCryptoBalance.cryptoWalletId;

                await queryRunner.manager.save(walletUsrTransaction);
            }

            const transactionCrypto = new TradingTransaction();
            const tradingIdGenerate = await this.transactionService.createTransactionId(
                conn,
                queryRunner,
                TransactionWorkflow.TYPE_TRADE
            );

            transactionCrypto.tradingId = tradingIdGenerate;
            transactionCrypto.userId = data.userId;
            transactionCrypto.coinAmount = coinNominalExchange;
            transactionCrypto.coinId = "825";
            transactionCrypto.fiatAmountConverted = fiatCurrentValue;
            transactionCrypto.type = 'COMM'; // Commision artinya
            transactionCrypto.createdBy = conn.email;
            transactionCrypto.createdDate = moment().toDate();

            await queryRunner.manager.save(transactionCrypto);

            const transCount = await queryRunner.manager.getRepository(CryptoWalletTransaction).createQueryBuilder('t').where('t.cryptoWalletId =:idw', {idw : cryptoUsrTransaction })
            .andWhere('t.userId = :idz', {idz : conn.userId })
            .orderBy('t.transactionOrder', 'DESC')
            .getOne();

            const cryptoBalanceDtl = new CryptoWalletTransaction();
            cryptoBalanceDtl.cryptoWalletId = walletUsrTransaction.cryptoWalletId;
            cryptoBalanceDtl.userId = data.userId;
            cryptoBalanceDtl.tradingId = tradingIdGenerate;
            // Helep here, gimana biar gk duplicate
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

        } catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    // admin functions for wallet
    async updateWalletBalanceByAdmin(conn: UserConnection, data: UpdateWalletBalanceValidator) {
        const queryRunner = await conn.db.createQueryRunner();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            
            // ini tergantung  nanti by fe mo masal atau satu2? kalo mo safety satu2 aja
            const walletBalanceDb = await queryRunner.manager.getRepository(CryptoWallet).createQueryBuilder('w').
            where('w.cryptoWalletId =:id', {id : data.cryptoWalletId})
            .andWhere('w.userId =:usr', {usr : data.userId})
            .getOne();

            if (!walletBalanceDb) throw new Error('Wallet User tidak ditemukan!');

            // sifatnya adjustment aja kayak leave balance sunfish
            walletBalanceDb.balance = walletBalanceDb.balance + (data.adjustment); // adjustment bisa negatif ya
            walletBalanceDb.modifiedBy = conn.email + '- admin';
            walletBalanceDb.modifiedDate = moment().toDate();
            
            // log detail
            // process detail crypto balance
            const transCount = await queryRunner.manager.getRepository(CryptoWalletTransaction).createQueryBuilder('t').where('t.cryptoWalletId =:idw', { idw: walletBalanceDb.cryptoWalletId })
                .andWhere('t.userId = :idz', { idz: data.userId })
                .orderBy('t.transactionOrder', 'DESC')
                .getOne();
            const adjustmentDetail = new CryptoWalletTransaction();
            const tradingIdGenerate = await this.transactionService.createTransactionId(conn, queryRunner, TransactionWorkflow.TYPE_TRADE);
            adjustmentDetail.cryptoWalletId = walletBalanceDb.cryptoWalletId;
            adjustmentDetail.userId = data.userId;
            adjustmentDetail.tradingId = 'ADMIN-' + tradingIdGenerate;
            adjustmentDetail.transactionOrder = (transCount?.transactionOrder ? transCount.transactionOrder : 0) + 1;
            adjustmentDetail.coinAmount = data.adjustment;
            adjustmentDetail.walletCashflow = data.adjustment < 0 ? 'OUT' : 'IN';
            adjustmentDetail.fiatAmountReceived = 0; // karena adjustment by admin atau mau ambil current pada saat itu?
            adjustmentDetail.adminNotes = data.adminNotes;
            adjustmentDetail.createdDate = moment().toDate();
            adjustmentDetail.modifiedDate = moment().toDate();
            adjustmentDetail.createdBy = conn.email + ' - Admin';
            adjustmentDetail.modifiedBy = conn.email + ' - Admin';

            await queryRunner.manager.getRepository(CryptoWallet).createQueryBuilder().update().set(walletBalanceDb).where('cryptoWalletId = :wid', {wid : walletBalanceDb.cryptoWalletId}).execute();
            await queryRunner.manager.getRepository(CryptoWalletTransaction).createQueryBuilder().insert().values(adjustmentDetail).execute();

            await queryRunner.commitTransaction();

        } catch (error) {
            await consoleDebug(error);
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async getWalletDetailByUser(conn: UserConnection, data: UpdateWalletBalanceValidator) {
        try {
            const walletBalanceDb = await conn.db.getRepository(CryptoWallet).createQueryBuilder('w').
            where('w.cryptoWalletId =:id', {id : data.cryptoWalletId})
            .andWhere('w.userId =:usr', {usr : data.userId})
            .getOne();

            if (!walletBalanceDb) throw new Error('Wallet User tidak ditemukan!');

            return walletBalanceDb;

        } catch (error) {
            throw error;
        }
    }


}

export class Message {
    success: boolean;
    message: string;
    tradingId?: string;
}