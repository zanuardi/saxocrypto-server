import { Controller } from "@nestjs/common";
import { Config } from "src/helpers/config.helper";
import { TransactionService } from "src/services/transaction.service";


@Controller(Config.getRevProxy('transactions'))
export class TransactionController {

    constructor(private readonly transactionService: TransactionService) {}

}