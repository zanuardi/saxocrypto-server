import { IsNotEmpty } from "class-validator";
import { MasterBank } from "src/models/master_bank";

export class FiatDepositRequestValidator {
    requestedAmount: number;
    payMethod: string;
    userTransferTranscript: string;
    bankId: string;
}


export class FiatDepositApproveValidator {
    depositId: string;
}

export class FiatDepositRejectValidator {
    @IsNotEmpty()
    depositId: string;
    
    @IsNotEmpty()
    adminNotes: string;
}

export class FiatWithdrawRequestValidator {
    fiatAmountAtRequest: number;
    userBankAccountId: string;
    userId?: number;
}

export class FiatWithdrawApproveValidator {
    withdrawId: string;
}

export class FiatWithdrawRejectValidator {
    @IsNotEmpty()
    withdrawId: string;
    
    @IsNotEmpty()
    adminNotes: string;
}

export class FiatRequestListDto {
    transactionId: string;
    amount: number;
    transactionType: string;
    date: string;
    status: number;
}


export class FiatRequestDetailValidator {
    requestId: string;
    type: string;
}

export class FiatRequestDetailDto {
    depositData: DepositDtlDto;
    withdrawData: WithdrawDtlDto;
}

export class FiatWalletTransactionDetailValidator {
    fiatWalletId: string;
}

export class FiatWalletAdjustmentValidator {
    fiatWalletId: string;
    remark: string;
    fiatNominal: number; // (bisa negatif atau positif)
}
export class DepositDtlDto {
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

export class WithdrawDtlDto {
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

export class BankAccountCompanyValidator {
    bankId: string;
    bankName: string;
    accountNumber: string;
    isActive?: number;
}

export class BankAccountUserNewValidator {
    bankName: string;
    accountNumber: string;
    holderName: string;
    isActive?: number;
    userId?: number; // untuk admin
}

export class BankAccountUserDeleteValidator {
    userBankAccountId: string;
}

export class BankAccountUserEditValidator {
    @IsNotEmpty()
    userBankAccountId: string;

    bankName: string;
    accountNumber: string;
    holderName: string;
    isActive: number;
}


export class MasterBankFilterValidator {
    type?: string;

}


export class MasterBankDataDto {
    type: MasterBankTypeDTO;
}

export class MasterBankTypeDTO {
    ewallet: MasterBank[];
    bank: MasterBank[];
}

export class FiatBalanceDetail {
    fiatWalletId: string;
}


