import { UserConnection } from "src/helpers/database.helper";
import { UserFiatWallet } from "src/models/user_fiat_wallet";
import { BankAccountCompanyValidator, BankAccountUserDeleteValidator, BankAccountUserEditValidator, BankAccountUserNewValidator, FiatBalanceDetail, FiatDepositApproveValidator, FiatDepositRejectValidator, FiatDepositRequestValidator, FiatRequestDetailDto, FiatRequestDetailValidator, FiatRequestListDto, FiatWalletAdjustmentValidator, FiatWalletTransactionDetailValidator, FiatWithdrawApproveValidator, FiatWithdrawRejectValidator, FiatWithdrawRequestValidator, MasterBankFilterValidator, MasterBankTypeDTO } from "src/validators/fiat.validator";
import { QueryRunner } from "typeorm";
import { TransactionService } from "./transaction.service";
import { BankAccount } from "src/models/bank_account";
import { UserFiatWalletDetail } from "src/models/user_fiat_wallet_detail";
import { BankAccountUser } from "src/models/bank_account_user";
import { User } from "src/models/user";
export declare class FiatService {
    private transactionService;
    constructor(transactionService: TransactionService);
    getWalletBalanceByUser(conn: UserConnection): Promise<UserFiatWallet>;
    getFiatTransactionDetail(conn: UserConnection, data: FiatWalletTransactionDetailValidator): Promise<UserFiatWalletDetail[]>;
    adjustBalanceUser(conn: UserConnection, data: FiatWalletAdjustmentValidator): Promise<void>;
    getFiatBalanceUsersList(conn: UserConnection): Promise<UserFiatWallet[]>;
    getFiatBalanceUserDetail(conn: UserConnection, data: FiatBalanceDetail): Promise<UserFiatWalletDetail[]>;
    getFiatRequestList(conn: UserConnection): Promise<FiatRequestListDto[]>;
    getFiatRequestDetail(conn: UserConnection, data: FiatRequestDetailValidator): Promise<FiatRequestDetailDto>;
    getCompanyBankTransaction(conn: UserConnection): Promise<BankAccount[]>;
    getCompanyBankActiveOnly(conn: UserConnection): Promise<BankAccount[]>;
    getUserBank(conn: UserConnection): Promise<BankAccountUser[]>;
    getMasterBank(conn: UserConnection, filter?: MasterBankFilterValidator): Promise<MasterBankTypeDTO>;
    createBankCode(queryRunner: QueryRunner): Promise<string>;
    createCompanyBankCode(queryRunner: QueryRunner): Promise<string>;
    editBankUser(conn: UserConnection, data: BankAccountUserEditValidator): Promise<Message>;
    editBankUserByAdmin(conn: UserConnection, data: BankAccountUserEditValidator): Promise<Message>;
    deleteUserBankByCode(conn: UserConnection, data: BankAccountUserDeleteValidator): Promise<Message>;
    getUserBankListingByAdmin(conn: UserConnection): Promise<User[]>;
    addNewBankUserByAdmin(conn: UserConnection, data: BankAccountUserNewValidator): Promise<Message>;
    addNewBankUser(conn: UserConnection, data: BankAccountUserNewValidator): Promise<Message>;
    addNewCompanyBank(conn: UserConnection, data: BankAccountCompanyValidator): Promise<Message>;
    editCompanyBank(conn: UserConnection, data: BankAccountCompanyValidator): Promise<Message>;
    createWalletId(queryRunner: QueryRunner, userId: number): Promise<string>;
    createInitialWalletBalance(queryRunner: QueryRunner, userId: number): Promise<Message>;
    addDepositRequest(conn: UserConnection, data: FiatDepositRequestValidator): Promise<Message>;
    addWithdrawRequest(conn: UserConnection, data: FiatWithdrawRequestValidator): Promise<Message>;
    approveDepositRequest(conn: UserConnection, data: FiatDepositApproveValidator): Promise<void>;
    approveWithdrawRequest(conn: UserConnection, data: FiatWithdrawApproveValidator): Promise<void>;
    rejectDepositRequest(conn: UserConnection, data: FiatDepositRejectValidator): Promise<Message>;
    rejectWithdrawRequest(conn: UserConnection, data: FiatWithdrawRejectValidator): Promise<Message>;
    getLatestOrderFiatWalletDetail(queryRunner: QueryRunner, fiatWalletId: string): Promise<number>;
}
export declare class Message {
    success: boolean;
    message: string;
}
