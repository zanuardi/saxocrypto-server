import { Injectable } from "@nestjs/common";
import * as moment from "moment";
import { UserConnection } from "src/helpers/database.helper";
import { consoleDebug } from "src/helpers/log.helper";
import { randomInt, randomIntRange } from "src/helpers/security.helper";
import { DepositRequest } from "src/models/deposit_request";
import { UserFiatWallet } from "src/models/user_fiat_wallet";
import { BankAccountCompanyValidator, BankAccountUserDeleteValidator, BankAccountUserEditValidator, BankAccountUserNewValidator, DepositDtlDto, FiatBalanceDetail, FiatDepositApproveValidator, FiatDepositRejectValidator, FiatDepositRequestValidator, FiatRequestDetailDto, FiatRequestDetailValidator, FiatRequestListDto, FiatWalletAdjustmentValidator, FiatWalletTransactionDetailValidator, FiatWithdrawApproveValidator, FiatWithdrawRejectValidator, FiatWithdrawRequestValidator, MasterBankFilterValidator, MasterBankTypeDTO, WithdrawDtlDto } from "src/validators/fiat.validator";
import { QueryRunner } from "typeorm";
import { TransactionService } from "./transaction.service";
import { TransactionWorkflow } from "src/helpers/tansaction-workflow.helper";
import { BankAccount } from "src/models/bank_account";
import { UserFiatWalletDetail } from "src/models/user_fiat_wallet_detail";
import { WithdrawRequest } from "src/models/withdraw_request";
import { BankAccountUser } from "src/models/bank_account_user";
import { MasterBank } from "src/models/master_bank";
import { User } from "src/models/user";
const { toWIB } = require('../helpers/date.helper');

@Injectable()
export class FiatService {

    
    constructor(private transactionService: TransactionService) {
        
    }

    async getWalletBalanceByUser(conn: UserConnection) {
        try {
            const userSearch = await conn.db.getRepository(UserFiatWallet).createQueryBuilder('fiat')
            .where('fiat.userId =:id', {id : conn.userId})
            .getOne();

            return userSearch;
        } catch (error) {
            throw error;
        }
    }

    async getFiatTransactionDetail(conn: UserConnection, data: FiatWalletTransactionDetailValidator) {
        try {
            const fiatTransaction = await conn.db.getRepository(UserFiatWalletDetail).createQueryBuilder('dtl')
            .where('dtl.fiatWalletId =:id', {id : data.fiatWalletId})
            .getMany();

            return fiatTransaction;
        } catch (error) {
            throw error;
        }
    }

    async adjustBalanceUser(conn: UserConnection, data: FiatWalletAdjustmentValidator) {
        const queryRunner = await conn.db.createQueryRunner();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();

            const userBalance = await queryRunner.manager.getRepository(UserFiatWallet).createQueryBuilder('w').where('w.fiatWalletId = :id', {id : data.fiatWalletId}).getOne();

            if (!userBalance) throw new Error('Wallet untuk FIAT pada user tidak ditemukan!');
            if (!data.remark) throw new Error('Data Remark harus diisi alasannya untuk apa dilakukan adjustment fiat!');

            const newAdjust = userBalance.balance + (data.fiatNominal);

            userBalance.balance = newAdjust;
            userBalance.modifiedBy = conn.email;
            userBalance.modifiedDate = moment().toDate();


            await queryRunner.manager.getRepository(UserFiatWallet).createQueryBuilder().update().set(userBalance).where('fiatWalletId =:id', {id : data.fiatWalletId}).execute();
            
            const dtlWallet = new UserFiatWalletDetail();
            dtlWallet.transactionOrder = await this.getLatestOrderFiatWalletDetail(queryRunner, data.fiatWalletId);
            dtlWallet.fiatWalletId = userBalance.fiatWalletId;
            dtlWallet.remark = data.remark;
            dtlWallet.nominalFlow = data.fiatNominal < 0 ? 'OUT' : 'IN';
            dtlWallet.nominalAmount = data.fiatNominal;
            dtlWallet.transactionNumber = await this.transactionService.createTransactionId(conn, queryRunner, TransactionWorkflow.TYPE_DEPOSIT) + 'ADMIN';
            dtlWallet.createdDate = moment().toDate();
            dtlWallet.modifiedDate = moment().toDate();
            dtlWallet.createdBy = conn.email;
            dtlWallet.modifiedBy = conn.email;

            await queryRunner.manager.getRepository(UserFiatWalletDetail).createQueryBuilder().insert().values(dtlWallet).execute();

            await queryRunner.commitTransaction();

        } catch(error) {
            await consoleDebug(error);
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
        
    }

    async getFiatBalanceUsersList(conn: UserConnection) {
        try {
            const fiatWallets = await conn.db.getRepository(UserFiatWallet).createQueryBuilder('fiat')
            .leftJoinAndMapOne('fiat.user', User, 'user', 'fiat.userId = user.userId')
            .select([
                'fiat.fiatWalletId',
                'fiat.userId',
                'fiat.balance',
                'fiat.modifiedDate',
                'user.userId',
                'user.fullName',
            ])
            .getMany();

            return fiatWallets;
        } catch(error) {
            throw error;
        }
    }

    async getFiatBalanceUserDetail(conn: UserConnection, data: FiatBalanceDetail) {
        try {
            const fiatTransactionDetail = await conn.db.getRepository(UserFiatWalletDetail).createQueryBuilder('dtl')
            .where('dtl.fiatWalletId =:id', {id : data.fiatWalletId})
            .orderBy('dtl.transactionOrder', 'ASC')
            .getMany()

            return fiatTransactionDetail;
        } catch (error) {
            throw error;
        }     
    }

    async getFiatRequestList(conn: UserConnection): Promise<FiatRequestListDto[]> {
        try {
            
            const data: FiatRequestListDto[] = [];
            let reqDeposit: DepositRequest[] = [];
            let reqWithdraw: WithdrawRequest[] = [];

            // cek kalo yg login user itu punya akses admin atau superadmin

            if (conn.roleId === 555 || conn.roleId === 777) {
                reqDeposit = await conn.db.getRepository(DepositRequest).createQueryBuilder('d').getMany();
                reqWithdraw = await conn.db.getRepository(WithdrawRequest).createQueryBuilder('w').getMany();
            } else {
                reqDeposit = await conn.db.getRepository(DepositRequest).createQueryBuilder('d').where('d.userId =:id', {id : conn.userId}).getMany();
                reqWithdraw = await conn.db.getRepository(WithdrawRequest).createQueryBuilder('w').where('w.userId =:id', {id : conn.userId}).getMany();
            }

            for (const d of reqDeposit) {
                const obj = new FiatRequestListDto();
                obj.transactionId = d.depositId;
                obj.amount = d.requestedAmount;
                obj.transactionType = 'Deposit';
                obj.date = toWIB(d.modifiedDate);
                obj.status = d.status;
                data.push(obj);
            }

            for (const w of reqWithdraw) {
                const obj = new FiatRequestListDto();
                obj.transactionId = w.withdrawId;
                obj.amount = w.fiatAmountAtRequest;
                obj.transactionType = 'Withdraw';
                obj.date = toWIB(w.modifiedDate);
                obj.status = w.status;
                data.push(obj);
            }

            return data;


        } catch (error) {
            throw error;
        }
    }

    async getFiatRequestDetail(conn: UserConnection, data: FiatRequestDetailValidator): Promise<FiatRequestDetailDto> {
        try {
            const result = new FiatRequestDetailDto();
            if (data.type === 'Deposit') {
                const reqData = await conn.db.getRepository(DepositRequest).createQueryBuilder('d')
                .leftJoinAndMapOne('d.bankAccount', BankAccount, 'bankAccount', 'd.bankId = bankAccount.bankId')
                .where('d.depositId =:id ', {id : data.requestId}).getOne();

                const obj = new DepositDtlDto();
                obj.depositId = reqData.depositId;
                obj.transactionType = 'Deposit';
                obj.status = reqData.status;
                obj.bankPayment = reqData.bankAccount.bankName;
                obj.bankPaymentAccountNo = reqData.bankAccount.accountNumber;
                obj.adminApproved = reqData.adminApprovalTimestamp;
                obj.adminNotes = reqData.adminNotes;
                obj.requestDate = reqData.createdDate;
                obj.modifiedDate = reqData.modifiedDate;
                obj.transferReceipt = reqData.userTransferTranscript;
                
                result.depositData = obj;

            } else if (data.type === 'Withdraw') {
                const reqData = await conn.db.getRepository(WithdrawRequest).createQueryBuilder('w')
                .leftJoinAndMapOne('w.bankaccountuser', BankAccountUser, 'bankaccountuser', 'w.userBankAccountId = bankaccountuser.userBankAccountId and w.userId = bankaccountuser.userId ')
                // Kurang que by wd id nya
                .where('w.withdrawId = :id', { id: data.requestId })
                .getOne();

                console.log(reqData);

                const obj = new WithdrawDtlDto();
                obj.withdrawId = reqData.withdrawId;
                obj.transactionType = 'Withdraw';
                obj.status = reqData.status;
                obj.bankCustomer = parseInt(reqData.bankaccountuser.accountNumber);
                obj.bankCustomerName = reqData.bankaccountuser.bankName;
                obj.bankCustomerHolderName = reqData.bankaccountuser.holderName;
                obj.approvedDate = reqData.adminTransferTimestamp;
                obj.requestDate = reqData.createdDate;
                obj.adminNotes = reqData.adminNotes;
                result.withdrawData = obj;
            }

            return result;
        } catch (error) {
            await consoleDebug(error);
            throw error;
        }
    }

    async getCompanyBankTransaction(conn: UserConnection) {
        try {
            const bankDb = await conn.db.getRepository(BankAccount).createQueryBuilder('b').getMany();
            return bankDb;
        } catch(error) {
            throw error;
        }
    }

    async getCompanyBankActiveOnly(conn: UserConnection) {
        try {
            const bankDb = await conn.db.getRepository(BankAccount).createQueryBuilder('b').where('b.isActive = 1').getMany();
            return bankDb;
        } catch (error) {
            throw error;
        }
    }

    async getUserBank(conn: UserConnection) {
        try {
            const usrBank = await conn.db.getRepository(BankAccountUser)
            .createQueryBuilder('b').where('b.userId =:id', {id : conn.userId}).getMany();
            return usrBank;
        } catch (error) {
            throw error;
        }
    }

    async getMasterBank(conn: UserConnection, filter?: MasterBankFilterValidator): Promise<MasterBankTypeDTO> {
      try {

        // bank
        // ewallet by standard cuma ada segini
        const respon: MasterBankTypeDTO = new MasterBankTypeDTO();
        respon.bank = [];
        respon.ewallet = [];
        const masterBank = await conn.db.getRepository(MasterBank).createQueryBuilder('mb');

        if (filter?.type) {
            masterBank.where('mb.type = :typ', {typ : filter.type});
        }

        const fullData = await masterBank.getMany();

        for (const d of fullData) {
            if (d.type === 'bank') {
                respon.bank.push(d);
            } else if (d.type === 'ewallet') {
                respon.ewallet.push(d);
            }
        }
        
        return respon;
        
      }  catch (error) {
        throw error;
      } 
    }

    async createBankCode(queryRunner: QueryRunner) {
        try {
            const getCountTotalBank = await queryRunner.manager.getRepository(BankAccountUser).createQueryBuilder().getCount();

            const code = 'BK-' + (await randomIntRange(0, 99999)).toString() + getCountTotalBank.toString();
            return code;
        } catch (error) {
            throw error;
        }
    }

    async createCompanyBankCode(queryRunner: QueryRunner) {
        try {
            const getCountTotalBank = await queryRunner.manager.getRepository(BankAccount).createQueryBuilder().getCount();

            const code = 'BC-' + (await randomIntRange(0, 99999)).toString() + getCountTotalBank.toString();
            return code;
        } catch (error) {
            throw error;
        }
    }

    async editBankUser(conn: UserConnection, data: BankAccountUserEditValidator): Promise<Message> {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();

            const userBank = await queryRunner.manager.getRepository(BankAccountUser).createQueryBuilder('b').where('b.userBankAccountId =:code', {code : data.userBankAccountId}).getOne();

            if (!userBank) throw new Error('Tidak ada data account bank tertampil!');

            userBank.bankName = data.bankName;
            userBank.accountNumber = data.accountNumber;
            userBank.modifiedBy = conn.email;
            userBank.holderName = data.holderName;
            userBank.isActive = data.isActive;
            userBank.modifiedDate = moment().toDate();

            await queryRunner.manager.getRepository(BankAccountUser).createQueryBuilder().update().set(userBank).where('userBankAccountId =:id', {id : data.userBankAccountId}).execute();

            result.success = true;
            result.message = 'Successfully edit bank user';

            await queryRunner.commitTransaction();

            return result;

        } catch (error) {

            await queryRunner.rollbackTransaction();
            console.log(error);
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async editBankUserByAdmin(conn: UserConnection, data: BankAccountUserEditValidator): Promise<Message> {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();

            const userBank = await queryRunner.manager.getRepository(BankAccountUser).createQueryBuilder('b').where('b.userBankAccountId =:code', {code : data.userBankAccountId}).getOne();

            if (!userBank) throw new Error('Tidak ada data account bank tertampil!');

            userBank.bankName = data.bankName;
            userBank.accountNumber = data.accountNumber;
            userBank.modifiedBy = conn.email + '-admin';
            userBank.holderName = data.holderName;
            userBank.isActive = data.isActive;
            userBank.modifiedDate = moment().toDate();

            await queryRunner.manager.getRepository(BankAccountUser).createQueryBuilder().update().set(userBank).where('userBankAccountId =:id', {id : data.userBankAccountId}).execute();

            result.success = true;
            result.message = 'Successfully edit bank user by admin';

            await queryRunner.commitTransaction();

            return result;

        } catch (error) {

            await queryRunner.rollbackTransaction();
            console.log(error);
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async deleteUserBankByCode(conn: UserConnection, data: BankAccountUserDeleteValidator): Promise<Message> {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();

            if (!data.userBankAccountId) throw new Error('Tidak dapat menghapus bank tersebut karena tidak ditemukan kodenya!');

            await queryRunner.manager.getRepository(BankAccountUser).createQueryBuilder().delete()
            .where('userBankAccountId =:code', {code : data.userBankAccountId})
            .andWhere('userId = :iduser', {iduser : conn.userId})
            .execute();

            await queryRunner.commitTransaction();

            result.message = 'Successfully delete bank user';
            result.success = true;
            return result;
        } catch (error) {
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async getUserBankListingByAdmin(conn: UserConnection) {
        try {
            const customerBank = await conn.db.getRepository(User).createQueryBuilder('user').
            leftJoinAndMapMany('user.bankAccountUsers', BankAccountUser, 'bankAccountUsers', 'user.userId = bankAccountUsers.userId')
            .select([
                'user.userId',
                'user.fullName',
                'bankAccountUsers',
            ])
            .getMany();

            return customerBank;
        } catch (error)  {
            throw error;
        }
    }

    async addNewBankUserByAdmin(conn: UserConnection, data: BankAccountUserNewValidator) {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();

            // bank validation

            const exsitBank = await queryRunner.manager.getRepository(BankAccountUser)
            .createQueryBuilder('b')
            // Fix dari cek per userId
            .where('b.userId = :userId', { userId: data.userId })
            .andWhere(
                '(b.bankName = :name OR b.accountNumber = :no)', 
                { name: data.bankName, no: data.accountNumber }
            )
            .getOne();

            if (exsitBank) throw new Error('Nama atau nomr rekening bank tersebut telah terdaftar di sistem. Silahkan masukan data yang tidak sama.');
            if (!data.accountNumber) throw new Error('Nomor rekening tidak boleh kosong!');
            if (!data.holderName) throw new Error('Nama pemegang account atau atas nama rekening tersebut tidak boleh kosong!');

            const newBank = new BankAccountUser();
            newBank.userBankAccountId = await this.createBankCode(queryRunner);
            newBank.bankName = data.bankName;
            newBank.userId = data.userId;
            newBank.accountNumber = data.accountNumber;
            newBank.holderName = data.holderName;
            newBank.createdBy = conn.email + '- admin';
            newBank.isActive = data.isActive ? data.isActive : 1;
            newBank.createdDate = moment().toDate();
            newBank.modifiedBy = conn.email + '- admin';
            newBank.modifiedDate = moment().toDate();

            await queryRunner.manager.getRepository(BankAccountUser).createQueryBuilder().insert().values(newBank).execute();
            await queryRunner.commitTransaction();
            result.success = true;
            result.message = 'Successfully add new user bank by admin';

            return result;
        } catch (error) {

            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async addNewBankUser(conn: UserConnection, data: BankAccountUserNewValidator) {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();

            // bank validation

            const exsitBank = await queryRunner.manager.getRepository(BankAccountUser)
            .createQueryBuilder('b')
            // Fix dari cek per userId
            .where('b.userId = :userId', { userId: conn.userId })
            .andWhere(
                '(b.bankName = :name OR b.accountNumber = :no)', 
                { name: data.bankName, no: data.accountNumber }
            )
            .getOne();

            if (exsitBank) throw new Error('Nama atau nomr rekening bank tersebut telah terdaftar di sistem. Silahkan masukan data yang tidak sama.');
            if (!data.accountNumber) throw new Error('Nomor rekening tidak boleh kosong!');
            if (!data.holderName) throw new Error('Nama pemegang account atau atas nama rekening tersebut tidak boleh kosong!');

            const newBank = new BankAccountUser();
            newBank.userBankAccountId = await this.createBankCode(queryRunner);
            newBank.bankName = data.bankName;
            newBank.userId = conn.userId;
            newBank.accountNumber = data.accountNumber;
            newBank.holderName = data.holderName;
            newBank.createdBy = conn.email;
            newBank.isActive = data.isActive ? data.isActive : 1;
            newBank.createdDate = moment().toDate();
            newBank.modifiedBy = conn.email;
            newBank.modifiedDate = moment().toDate();

            await queryRunner.manager.getRepository(BankAccountUser).createQueryBuilder().insert().values(newBank).execute();
            await queryRunner.commitTransaction();
            result.success = true;
            result.message = 'Successfully add new user bank';

            return result;
        } catch (error) {

            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async addNewCompanyBank(conn: UserConnection, data: BankAccountCompanyValidator): Promise<Message> {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();

            // get by code validation
            const existBankComp = await queryRunner.manager.getRepository(BankAccount).createQueryBuilder('c').where('c.bankId =:lookup', {lookup : data.bankId})
            .getOne();

            if (existBankComp) throw new Error('Bank tersebut telah terdaftar untuk perusahaan. Silahkan input bank lainnya');

            const newBankId = await this.createCompanyBankCode(queryRunner);
            const newBank = new BankAccount();
            newBank.bankId = newBankId;
            newBank.bankName = data.bankName;
            newBank.accountNumber = data.accountNumber;
            newBank.isActive = data.isActive ? data.isActive : 1; // default 1 kalau nggak ada
            newBank.createdBy = conn.email;
            newBank.createdDate = moment().toDate();
            newBank.modifiedBy = conn.email;
            newBank.modifiedDate = moment().toDate();

            await queryRunner.manager.getRepository(BankAccount).createQueryBuilder().insert().values(newBank).execute();
            await queryRunner.commitTransaction();

            result.success = true;
            result.message = 'Successfully add new company bank';

            return result;
        } catch (error) {

            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async editCompanyBank(conn: UserConnection, data: BankAccountCompanyValidator): Promise<Message> {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();

            const existing = await queryRunner.manager.getRepository(BankAccount).createQueryBuilder('b').where('b.bankId =:id', {id : data.bankId}).getOne();
            
            if (!existing) throw new Error('Tidak dapat menemukan bank, silahkan cek kode bank yang akan anda edit');

            existing.bankName = data.bankName;
            existing.accountNumber = data.accountNumber;
            existing.modifiedBy = conn.email;
            existing.isActive = data.isActive;
            existing.modifiedDate = moment().toDate();

            await queryRunner.manager.getRepository(BankAccount).createQueryBuilder().update().set(existing).where('bankId=:id', {id : data.bankId}).execute();
            await queryRunner.commitTransaction();

            result.success = true;
            result.message = 'Successfully edit company bank';

            return result;
        } catch (error) {

            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async createWalletId(queryRunner: QueryRunner, userId: number) {
        try {
            const num = await randomInt(999);
            const unixTime = moment().unix();
            const countBalance = await queryRunner.manager.getRepository(UserFiatWallet).createQueryBuilder().getCount();
            
            const code = 'FW' + num.toString() + unixTime.toString() + countBalance.toString() + userId.toString();

            return code;

        } catch(error) {
            await consoleDebug(error);
            throw error;
        }
    }

    async createInitialWalletBalance(queryRunner:QueryRunner, userId: number): Promise<Message> {
        let result = new Message();
        try {

            const newBalance = new UserFiatWallet();
            const walletId = await this.createWalletId(queryRunner, userId);
            newBalance.fiatWalletId = walletId;
            newBalance.userId = userId;
            newBalance.balance = 0;
            newBalance.createdBy = 'system-registration';
            newBalance.modifiedBy = 'system-registration';
            newBalance.createdDate = moment().toDate();
            newBalance.modifiedDate = moment().toDate();

            await queryRunner.manager.getRepository(UserFiatWallet).createQueryBuilder().insert().values(newBalance).execute();

            result.success = true;
            result.message = 'success create wallet balance';
            return result;
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

    async addDepositRequest(conn: UserConnection, data: FiatDepositRequestValidator): Promise<Message> {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            
            const newReq = new DepositRequest();

            const generatedTransactionId = await this.transactionService.createTransactionId(conn, queryRunner, TransactionWorkflow.TYPE_DEPOSIT);
            newReq.depositId = generatedTransactionId;
            newReq.userId = conn.userId;
            newReq.requestedAmount = data.requestedAmount;
            newReq.status = 0;
            newReq.adminNotes = '';
            newReq.bankId = data.bankId;
            newReq.userTransferTranscript = data.userTransferTranscript;
            newReq.createdDate = moment().toDate();
            newReq.modifiedDate = moment().toDate();
            newReq.createdBy = conn.email;
            newReq.modifiedBy = conn.email;

            await queryRunner.manager.getRepository(DepositRequest).createQueryBuilder().insert().values(newReq).execute();
            await queryRunner.commitTransaction();

            result.success = true;
            result.message = 'Successfully addd deposit request';
            return result;
        } catch (error) {
            await consoleDebug(error);
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async addWithdrawRequest(conn: UserConnection, data: FiatWithdrawRequestValidator): Promise<Message> {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            
            const newReq = new WithdrawRequest();

            const generatedTransactionId = await this.transactionService.createTransactionId(conn, queryRunner, TransactionWorkflow.TYPE_WITHDRAW);
            newReq.withdrawId = generatedTransactionId;
            newReq.userId = conn.userId;
            newReq.fiatAmountAtRequest = data.fiatAmountAtRequest;
            newReq.status = 0;
            newReq.adminNotes = '';
            newReq.userBankAccountId = data.userBankAccountId;
            newReq.createdDate = moment().toDate();
            newReq.modifiedDate = moment().toDate();
            newReq.createdBy = conn.email;
            newReq.modifiedBy = conn.email;

            await queryRunner.manager.getRepository(WithdrawRequest).createQueryBuilder().insert().values(newReq).execute();
            await queryRunner.commitTransaction();

            result.success = true;
            result.message = 'Successfully add withdraw request';
            return result;
        } catch (error) {
            await consoleDebug(error);
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async approveDepositRequest(conn: UserConnection, data: FiatDepositApproveValidator) {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();

            const approvedReq = await queryRunner.manager.getRepository(DepositRequest).createQueryBuilder('r').where('r.depositId =:id', {id : data.depositId})
            .getOne();

            if (!approvedReq) throw new Error('Request tidak ditemukan!');

            approvedReq.status = 1;
            approvedReq.modifiedDate = moment().toDate();
            approvedReq.modifiedBy = conn.email;
            approvedReq.adminApprovalTimestamp = moment().toDate();

            // update user balance
            const usrBalance = await queryRunner.manager.getRepository(UserFiatWallet).createQueryBuilder('w').where('w.userId =:id', {id : approvedReq.userId}).getOne();
            
            const newBalance = usrBalance.balance + approvedReq.requestedAmount;
            usrBalance.balance = newBalance;
            usrBalance.modifiedBy = conn.email;
            usrBalance.modifiedDate = moment().toDate();

            // detail transaction balance
            
            // get transaction count

            const existDtl = await queryRunner.manager.getRepository(UserFiatWalletDetail).createQueryBuilder('dtl').orderBy('dtl.transactionOrder', 'DESC').getOne();
            const netCount = (existDtl ? existDtl.transactionOrder : 0) + 1;

            const balanceTransaction = new UserFiatWalletDetail();
            balanceTransaction.fiatWalletId = usrBalance.fiatWalletId;
            balanceTransaction.nominalAmount = approvedReq.requestedAmount;
            balanceTransaction.transactionNumber = approvedReq.depositId;
            balanceTransaction.transactionOrder = netCount;
            balanceTransaction.nominalFlow = 'IN';
            balanceTransaction.createdDate = moment().toDate();
            balanceTransaction.modifiedDate = moment().toDate();
            balanceTransaction.createdBy = conn.email;
            balanceTransaction.modifiedBy = conn.email;

            await queryRunner.manager.getRepository(UserFiatWallet).createQueryBuilder().update().set(usrBalance).where('fiatWalletId =:balanceId', {balanceId : usrBalance.fiatWalletId}).execute();
            await queryRunner.manager.getRepository(UserFiatWalletDetail).createQueryBuilder().insert().values(balanceTransaction).execute();
            await queryRunner.manager.getRepository(DepositRequest).createQueryBuilder().update().set(approvedReq).where('depositId =:depid', {depid : data.depositId }).execute();

            await queryRunner.commitTransaction();

            result.success = true;
            result.message = 'success approve and update the user balance';

        } catch (error) {
            await consoleDebug(error);
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async approveWithdrawRequest(conn: UserConnection, data: FiatWithdrawApproveValidator) {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();

            const approvedReq = await queryRunner.manager.getRepository(WithdrawRequest).createQueryBuilder('r').where('r.withdrawId =:id', {id : data.withdrawId})
            .getOne();

            if (!approvedReq) throw new Error('Request tidak ditemukan!');

            approvedReq.status = 1;
            approvedReq.modifiedDate = moment().toDate();
            approvedReq.modifiedBy = conn.email;

            // update user balance
            const usrBalance = await queryRunner.manager.getRepository(UserFiatWallet).createQueryBuilder('w').where('w.userId =:id', {id : approvedReq.userId}).getOne();
            
            const newBalance = usrBalance.balance - approvedReq.fiatAmountAtRequest;
            usrBalance.balance = newBalance;
            usrBalance.modifiedBy = conn.email;
            usrBalance.modifiedDate = moment().toDate();

            // detail transaction balance
            
            // get transaction count

            const existDtl = await queryRunner.manager.getRepository(UserFiatWalletDetail).createQueryBuilder('dtl').orderBy('dtl.transactionOrder', 'DESC').getOne();
            const netCount = (existDtl ? existDtl.transactionOrder : 0) + 1;

            const balanceTransaction = new UserFiatWalletDetail();
            balanceTransaction.fiatWalletId = usrBalance.fiatWalletId;
            balanceTransaction.nominalAmount = approvedReq.fiatAmountAtRequest;
            balanceTransaction.transactionOrder = netCount;
            balanceTransaction.transactionNumber = approvedReq.withdrawId;
            balanceTransaction.nominalFlow = 'OUT';
            balanceTransaction.createdDate = moment().toDate();
            balanceTransaction.modifiedDate = moment().toDate();
            balanceTransaction.createdBy = conn.email;
            balanceTransaction.modifiedBy = conn.email;

            await queryRunner.manager.getRepository(UserFiatWallet).createQueryBuilder().update().set(usrBalance).where('fiatWalletId =:balanceId', {balanceId : usrBalance.fiatWalletId}).execute();
            await queryRunner.manager.getRepository(UserFiatWalletDetail).createQueryBuilder().insert().values(balanceTransaction).execute();
            await queryRunner.manager.getRepository(WithdrawRequest).createQueryBuilder().update().set(approvedReq).where('withdrawId =:idW', {idW : data.withdrawId }).execute();

            await queryRunner.commitTransaction();

            result.success = true;
            result.message = 'success approve and update the user balance';

        } catch (error) {
            await consoleDebug(error);
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async rejectDepositRequest(conn: UserConnection, data: FiatDepositRejectValidator): Promise<Message> {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();

            if (!data.adminNotes || data?.adminNotes === '') throw new Error('Alasan untuk reject request tersebut harus diisi, tidak boleh kosong');

            const getReject = await queryRunner.manager.getRepository(DepositRequest).createQueryBuilder('r').where('r.depositId =:id', {id : data.depositId})
            .getOne();

            if (!getReject) throw new Error('Request tidak ditemukan!');

            getReject.status = -1;
            getReject.modifiedDate = moment().toDate();
            getReject.modifiedBy = conn.email;
            getReject.adminNotes = data.adminNotes;

            await queryRunner.manager.getRepository(DepositRequest).createQueryBuilder().update().set(getReject).where('depositId =:id', {id : data.depositId}).execute();
            await queryRunner.commitTransaction();

            result.success = true;
            result.message = 'Successfully reject deposit request';

            return result;
        } catch (error) {
            await consoleDebug(error);
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async rejectWithdrawRequest(conn: UserConnection, data: FiatWithdrawRejectValidator): Promise<Message> {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new Message();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();

            if (!data.adminNotes || data?.adminNotes === '') throw new Error('Alasan untuk reject request tersebut harus diisi, tidak boleh kosong');

            const getReject = await queryRunner.manager.getRepository(WithdrawRequest).createQueryBuilder('r').where('r.withdrawId =:id', {id : data.withdrawId})
            .getOne();

            if (!getReject) throw new Error('Request tidak ditemukan!');

            getReject.status = -1;
            getReject.modifiedDate = moment().toDate();
            getReject.modifiedBy = conn.email;
            getReject.adminNotes = data.adminNotes;

            await queryRunner.manager.getRepository(WithdrawRequest).createQueryBuilder().update().set(getReject).where('withdrawId =:id', {id : data.withdrawId}).execute();
            await queryRunner.commitTransaction();

            result.success = true;
            result.message = 'Successfully reject withdraw request';

            return result;
        } catch (error) {
            await consoleDebug(error);
            await queryRunner.rollbackTransaction();
            throw error;
        } finally {
            await queryRunner.release();
        }
    }

    async getLatestOrderFiatWalletDetail(queryRunner: QueryRunner, fiatWalletId: string) {
        const existDtl = await queryRunner.manager.getRepository(UserFiatWalletDetail).createQueryBuilder('dtl')
        .where('dtl.fiatWalletId =:id', {id : fiatWalletId})
        .orderBy('dtl.transactionOrder', 'DESC')
        .getOne();
        const netCount = (existDtl ? existDtl.transactionOrder : 0) + 1;

        return netCount;
    }
}



export class Message {
    success : boolean;
    message : string;
}