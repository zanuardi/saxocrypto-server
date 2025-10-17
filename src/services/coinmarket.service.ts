import { Injectable } from "@nestjs/common";
import axios from "axios";
import { UserConnection } from "src/helpers/database.helper";
import { CryptocurrencyType } from "src/models/cryptocurrency_type";
import * as moment from "moment";
import { consoleDebug } from "src/helpers/log.helper";


@Injectable()
export class CoinMarketService {


    async getCoinAPI() {
        let HttpClient = axios.create();
        const rest = await HttpClient({
            method : 'post',
            url : 'https://www.saxotrd.com/api/getCoins',
            headers : {
              "Content-Type" : "application/json",
              // "Authorization" : "Basic dXNtYW5ydWJpYW50b3JvcW9kcnFvZHJiZWV3b293YToyNjM3NmVkeXV3OWUwcmkzNDl1ZA=="
            },
        });
        console.log('data API');
        console.log(rest);
        return rest.data;
    }

    async getLatestCryptoCurrencyData(conn: UserConnection, isCron?: boolean) { // kalo id sih harusnya gak berubah2
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();

            const listCoinUpdate: CryptocurrencyType[] = [];

            const coinMarketData = await this.getCoinAPI();

            // console.log('data coin market cap');
            // console.log(coinMarketData.data.length);
            
            for (let z = 0; z < coinMarketData?.data?.length; z++) {
                // console.log('masuk loop zzz');
                const datacoin = coinMarketData.data[z];
                // console.log('data coin bawah');
                // console.log(datacoin);
                const updateCrypto = new CryptocurrencyType();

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

            await queryRunner.manager.getRepository(CryptocurrencyType).createQueryBuilder().delete().execute();
            await queryRunner.manager.getRepository(CryptocurrencyType).createQueryBuilder().insert().values(listCoinUpdate).execute();


            await queryRunner.commitTransaction();

            result.success = true;
            result.message = 'Successfully update crypto currency data';
            
        } catch (error) {
            await consoleDebug(error);
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    // async getAPIData() {
    //     return (await this.getCoinAPI()).data;
    // }

    async getIdrFiatValue(coinId: string, coinNominal: number) {
        let HttpClient = axios.create();
        const coinNominalToFiat = coinNominal.toString();
        const rest = await HttpClient({
            method : 'post',
            url : 'https://pro-api.coinmarketcap.com/v2/tools/price-conversion?amount='+ coinNominalToFiat +'&convert=IDR&id=' + coinId,
            headers : {
              "Content-Type" : "application/json",
              "X-CMC_PRO_API_KEY" : "557e36ed-08ab-4fc8-95ea-2279ea45d56f",
              // "Authorization" : "Basic dXNtYW5ydWJpYW50b3JvcW9kcnFvZHJiZWV3b293YToyNjM3NmVkeXV3OWUwcmkzNDl1ZA=="
            },
        });
        console.log('data API');
        console.log(rest);
        if (rest?.status === 200) {
            return rest?.data['data']['quote']['IDR']['price'];
        } else {
            throw new Error('Tidak dapat mengambil value market saat ini! silahkan coba lagi kemabali - ');
        }

    }
}

export class Message {
    success: boolean;
    message: string;
}