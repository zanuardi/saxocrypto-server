import { Injectable } from "@nestjs/common";
import * as moment from "moment";
import { UserConnection } from "src/helpers/database.helper";
import { randomInt } from "src/helpers/security.helper";
import { TransactionWorkflow } from "src/helpers/tansaction-workflow.helper";
import { CryptoWalletTransaction } from "src/models/crypto_wallet_transaction";
import { DepositRequest } from "src/models/deposit_request";
import { WithdrawRequest } from "src/models/withdraw_request";
import { QueryRunner } from "typeorm";


@Injectable()
export class TransactionService {


    async createTransactionId(conn: UserConnection, queryRunner: QueryRunner, transactionFlowType: string): Promise<string> {
        let transactionCode = ''
        try {
            let countTData = 0;
            const unix = moment().unix();
            const randomTransactionNo = await randomInt(9999);
            if (transactionFlowType === TransactionWorkflow.TYPE_DEPOSIT) {
                countTData = await queryRunner.manager.getRepository(DepositRequest).createQueryBuilder().getCount();
            } else if (transactionFlowType === TransactionWorkflow.TYPE_WITHDRAW) {
                countTData = await queryRunner.manager.getRepository(WithdrawRequest).createQueryBuilder().getCount();
            } else if(transactionFlowType === TransactionWorkflow.TYPE_TRADE) {
                // db crypto table
                countTData = await queryRunner.manager.getRepository(CryptoWalletTransaction).createQueryBuilder().getCount();
            } else if (transactionFlowType === TransactionWorkflow.TYPE_WORKFLOW) {

            }

            transactionCode = transactionFlowType + '-' + randomTransactionNo.toString() + unix.toString() + countTData.toString();

        console.log('gen id');
        console.log(transactionCode);
        return transactionCode;
        } catch (error) {
            throw error;
        }
    }
    async addTransaction(conn: UserConnection, ) {
        try {
            
        } catch (error) {
            throw error;
        } 
    }
}