"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Message = exports.CoinMarketService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("axios");
const cryptocurrency_type_1 = require("../models/cryptocurrency_type");
const moment = require("moment");
const log_helper_1 = require("../helpers/log.helper");
let CoinMarketService = class CoinMarketService {
    async getCoinAPI() {
        let HttpClient = axios_1.default.create();
        const rest = await HttpClient({
            method: 'post',
            url: 'https://www.saxotrd.com/api/getCoins',
            headers: {
                "Content-Type": "application/json",
            },
        });
        console.log('data API');
        console.log(rest);
        return rest.data;
    }
    async getLatestCryptoCurrencyData(conn, isCron) {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            const listCoinUpdate = [];
            const coinMarketData = await this.getCoinAPI();
            for (let z = 0; z < coinMarketData?.data?.length; z++) {
                const datacoin = coinMarketData.data[z];
                const updateCrypto = new cryptocurrency_type_1.CryptocurrencyType();
                updateCrypto.coinId = datacoin['id'];
                updateCrypto.coinCode = datacoin['symbol'];
                updateCrypto.coinName = datacoin['name'];
                updateCrypto.currentUsdRate = datacoin['quote']['USD']['price'];
                updateCrypto.currentIdrRate = datacoin['priceInTargetCurrency']['price'];
                updateCrypto.coinmarketcapRawdata = JSON.stringify(datacoin);
                updateCrypto.createdBy = isCron ? 'cron-coinmarket' : conn.email;
                updateCrypto.modifiedBy = isCron ? 'cron-coinmarket' : conn.email;
                updateCrypto.createdDate = moment().toDate();
                updateCrypto.modifiedDate = moment().toDate();
                listCoinUpdate.push(updateCrypto);
            }
            await queryRunner.manager.getRepository(cryptocurrency_type_1.CryptocurrencyType).createQueryBuilder().delete().execute();
            await queryRunner.manager.getRepository(cryptocurrency_type_1.CryptocurrencyType).createQueryBuilder().insert().values(listCoinUpdate).execute();
            await queryRunner.commitTransaction();
            result.success = true;
            result.message = 'Successfully update crypto currency data';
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
    async getIdrFiatValue(coinId, coinNominal) {
        let HttpClient = axios_1.default.create();
        const coinNominalToFiat = coinNominal.toString();
        const rest = await HttpClient({
            method: 'post',
            url: 'https://pro-api.coinmarketcap.com/v2/tools/price-conversion?amount=' + coinNominalToFiat + '&convert=IDR&id=' + coinId,
            headers: {
                "Content-Type": "application/json",
                "X-CMC_PRO_API_KEY": "557e36ed-08ab-4fc8-95ea-2279ea45d56f",
            },
        });
        console.log('data API');
        console.log(rest);
        if (rest?.status === 200) {
            return rest?.data['data']['quote']['IDR']['price'];
        }
        else {
            throw new Error('Tidak dapat mengambil value market saat ini! silahkan coba lagi kemabali - ');
        }
    }
};
exports.CoinMarketService = CoinMarketService;
exports.CoinMarketService = CoinMarketService = __decorate([
    (0, common_1.Injectable)()
], CoinMarketService);
class Message {
}
exports.Message = Message;
//# sourceMappingURL=coinmarket.service.js.map