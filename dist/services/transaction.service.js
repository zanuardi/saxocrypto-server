"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TransactionService = void 0;
const common_1 = require("@nestjs/common");
const moment = require("moment");
const security_helper_1 = require("../helpers/security.helper");
const crypto_wallet_transaction_1 = require("../models/crypto_wallet_transaction");
const deposit_request_1 = require("../models/deposit_request");
const withdraw_request_1 = require("../models/withdraw_request");
let TransactionService = class TransactionService {
    async createTransactionId(conn, queryRunner, transactionFlowType) {
        let transactionCode = '';
        try {
            let countTData = 0;
            const unix = moment().unix();
            const randomTransactionNo = await (0, security_helper_1.randomInt)(9999);
            if (transactionFlowType === "DP") {
                countTData = await queryRunner.manager.getRepository(deposit_request_1.DepositRequest).createQueryBuilder().getCount();
            }
            else if (transactionFlowType === "WD") {
                countTData = await queryRunner.manager.getRepository(withdraw_request_1.WithdrawRequest).createQueryBuilder().getCount();
            }
            else if (transactionFlowType === "TRD") {
                countTData = await queryRunner.manager.getRepository(crypto_wallet_transaction_1.CryptoWalletTransaction).createQueryBuilder().getCount();
            }
            else if (transactionFlowType === "FL") {
            }
            transactionCode = transactionFlowType + '-' + randomTransactionNo.toString() + unix.toString() + countTData.toString();
            console.log('gen id');
            console.log(transactionCode);
            return transactionCode;
        }
        catch (error) {
            throw error;
        }
    }
    async addTransaction(conn) {
        try {
        }
        catch (error) {
            throw error;
        }
    }
};
exports.TransactionService = TransactionService;
exports.TransactionService = TransactionService = __decorate([
    (0, common_1.Injectable)()
], TransactionService);
//# sourceMappingURL=transaction.service.js.map