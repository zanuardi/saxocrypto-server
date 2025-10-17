import { MasterBank } from "src/models/master_bank";
export declare class FiatDepositRequestValidator {
    requestedAmount: number;
    payMethod: string;
    userTransferTranscript: string;
    bankId: string;
}
export declare class FiatDepositApproveValidator {
    depositId: string;
}
export declare class FiatDepositRejectValidator {
    depositId: string;
    adminNotes: string;
}
export declare class FiatWithdrawRequestValidator {
    fiatAmountAtRequest: number;
    userBankAccountId: string;
    userId?: number;
}
export declare class FiatWithdrawApproveValidator {
    withdrawId: string;
}
export declare class FiatWithdrawRejectValidator {
    withdrawId: string;
    adminNotes: string;
}
export declare class FiatRequestListDto {
    transactionId: string;
    amount: number;
    transactionType: string;
    date: Date;
    status: number;
}
export declare class FiatRequestDetailValidator {
    requestId: string;
    type: string;
}
export declare class FiatRequestDetailDto {
    depositData: DepositDtlDto;
    withdrawData: WithdrawDtlDto;
}
export declare class FiatWalletTransactionDetailValidator {
    fiatWalletId: string;
}
export declare class FiatWalletAdjustmentValidator {
    fiatWalletId: string;
    remark: string;
    fiatNominal: number;
}
export declare class DepositDtlDto {
    depositId: string;
    transactionType: string;
    status: number;
    bankPayment: string;
    bankPaymentAccountNo: string;
    adminApproved: Date;
    adminNotes: string;
    requestDate: Date;
    modifiedDate: Date;
    transferReceipt: string;
}
export declare class WithdrawDtlDto {
    withdrawId: string;
    transactionType: string;
    status: number;
    bankCustomer: number;
    bankCustomerName: string;
    bankCustomerHolderName: string;
    approvedDate: Date;
    adminNotes: string;
    requestDate: Date;
}
export declare class BankAccountCompanyValidator {
    bankId: string;
    bankName: string;
    accountNumber: string;
    isActive?: number;
}
export declare class BankAccountUserNewValidator {
    bankName: string;
    accountNumber: string;
    holderName: string;
    isActive?: number;
    userId?: number;
}
export declare class BankAccountUserDeleteValidator {
    userBankAccountId: string;
}
export declare class BankAccountUserEditValidator {
    userBankAccountId: string;
    bankName: string;
    accountNumber: string;
    holderName: string;
    isActive: number;
}
export declare class MasterBankFilterValidator {
    type?: string;
}
export declare class MasterBankDataDto {
    type: MasterBankTypeDTO;
}
export declare class MasterBankTypeDTO {
    ewallet: MasterBank[];
    bank: MasterBank[];
}
export declare class FiatBalanceDetail {
    fiatWalletId: string;
}
