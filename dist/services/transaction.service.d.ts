import { UserConnection } from "src/helpers/database.helper";
import { QueryRunner } from "typeorm";
export declare class TransactionService {
    createTransactionId(conn: UserConnection, queryRunner: QueryRunner, transactionFlowType: string): Promise<string>;
    addTransaction(conn: UserConnection): Promise<void>;
}
