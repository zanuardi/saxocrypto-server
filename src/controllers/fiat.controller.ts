import { Body, Controller, Post, Req, UploadedFile, UseGuards, UseInterceptors } from "@nestjs/common";
import { FileInterceptor } from "@nestjs/platform-express/multer";
import { diskStorage } from "multer";
import * as fs from 'fs-extra';
import { AdminAuthorizationGuard } from "src/guards/admin-authorization.guard";
import { createConnection } from "src/helpers/database.helper";
import { response, responseError } from "src/helpers/response.helper";
import { FiatService } from "src/services/fiat.service";
import { BankAccountCompanyValidator, BankAccountUserDeleteValidator, BankAccountUserEditValidator, BankAccountUserNewValidator, FiatBalanceDetail, FiatDepositApproveValidator, FiatDepositRejectValidator, FiatDepositRequestValidator, FiatRequestDetailValidator, FiatWalletAdjustmentValidator, FiatWalletTransactionDetailValidator, FiatWithdrawApproveValidator, FiatWithdrawRejectValidator, FiatWithdrawRequestValidator, MasterBankFilterValidator } from "src/validators/fiat.validator";
import { FormFile } from "src/validators/formfile.validator";
import { getFileExtension } from "src/helpers/storage.helper";
import { StorageResponse } from "src/validators/storage.validator";
import { createPaginationOptions } from "src/helpers/pagination.helper";
import { Config } from "src/helpers/config.helper";


@Controller(Config.getRevProxy('fiat'))
export class FiatController {
    constructor(private readonly fiatService: FiatService) {}


    @Post('balance/getWalletBalance')
    async getFiatWalletByUser(@Req() req) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.getWalletBalanceByUser(connection);
            return response('succes', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @UseGuards(AdminAuthorizationGuard)
    @Post('balance/adjustWalletBalance')
    async adjustWalletBalance(@Req() req, @Body() body: FiatWalletAdjustmentValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.adjustBalanceUser(connection, body);
            return response('success', result);
        } catch(error) {
            return responseError(error.message, 500);
        }
    }

    @Post('getRequestList')
    async getFiatRequestList(@Req() req) {
        try {
            const connection = await createConnection(req.auth);
            const pagination = createPaginationOptions(req);

            const result = await this.fiatService.getFiatRequestList(connection);

            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @Post('getFiatWalletTransactionDetail')
    async getFiatWalletDetail(@Req() req, @Body() body: FiatWalletTransactionDetailValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.getFiatTransactionDetail(connection, body);
            return response('success', result);
        } catch(error) {
            return responseError(error.message, 500);
        }
    }

    @Post('request/getDetail')
    async getFiatRequestDetail(@Req() req, @Body() body: FiatRequestDetailValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.getFiatRequestDetail(connection, body);
            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @Post('getBank')
    async getCompanyBank() {
        try {
            const connection = await createConnection();
            const result = await this.fiatService.getCompanyBankTransaction(connection);
            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @Post('getBankFormList')
    async getCompanyBankForm() {
        try {
            const connection = await createConnection();
            const result = await this.fiatService.getCompanyBankActiveOnly(connection);
            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @Post('getUserBank')
    async getUserBank(@Req() req) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.getUserBank(connection);
            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @Post('getMasterBank')
    async getMasterBank(@Req() req, @Body() filter?: MasterBankFilterValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.getMasterBank(connection, filter);
            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @Post('addUserBank')
    async addUserBank(@Req() req, @Body() body: BankAccountUserNewValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.addNewBankUser(connection, body);
            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @Post('editUserBank')
    // Fix body undefined, jadi @Body()
    async editUserBank(@Req() req, @Body() body: BankAccountUserEditValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.editBankUser(connection, body);
            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }


    @Post('deleteUserBank')
    async deleteUserBank(@Req() req, @Body() body: BankAccountUserDeleteValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.deleteUserBankByCode(connection, body);
            return response('success', result);
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @Post('request/deposit/add')
    async depositFiat(@Req() req, @Body() body: FiatDepositRequestValidator) {
        try {
            const connect = await createConnection(req.auth);
            const result = await this.fiatService.addDepositRequest(connect, body);
            return response(result.message, result.success)
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @Post('request/withdraw/add')
    async withdrawFiat(@Req() req, @Body() body: FiatWithdrawRequestValidator) {
        try {
            const connect = await createConnection(req.auth);
            const result = await this.fiatService.addWithdrawRequest(connect, body);
            return response(result.message, result.success)
        } catch (error) {
            return responseError(error.message, 500);
        }
    }

    @Post('request/deposit/uploadTranscript')
    @UseInterceptors(FileInterceptor('file',{dest : './storage/deposits'}))
    async uploadReceipt(@UploadedFile() file: Express.Multer.File) {
        // console.log(file['originalname']);
       //  console.log(file.originalname);
        
        const saveServerFileName = file.filename + await getFileExtension(file.originalname);
        await fs.move('./storage/deposits/' + file.filename, './storage/deposits/' + saveServerFileName);

        const receiptSaveUpload = new StorageResponse();
        receiptSaveUpload.status = 'uploaded';
        receiptSaveUpload.fileName = saveServerFileName;

        return response('success', receiptSaveUpload);
    }

    // admin API

    @UseGuards(AdminAuthorizationGuard)
    @Post('addCompanyBank')
    async addCompanyBankMaster(@Req() req, @Body() body: BankAccountCompanyValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.addNewCompanyBank(connection, body);
            return response('success', result);
        } catch(error) {
            return responseError(error.message, 500);
        }
    }

    @UseGuards(AdminAuthorizationGuard)
    @Post('admin/getUserBankListing')
    async getUserBankListing(@Req() req) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.getUserBankListingByAdmin(connection);
            return response('success', result);
        } catch(error) {
            return responseError(error.message, 500);
        }
    }

    @UseGuards(AdminAuthorizationGuard)
    @Post('admin/addUserBank')
    async addUserBankByAdmin(@Req() req, @Body() body: BankAccountUserNewValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.addNewBankUserByAdmin(connection, body);
            return response('success', result);
        } catch(error) {
            return responseError(error.message, 500);
        }
    }

    @UseGuards(AdminAuthorizationGuard)
    @Post('admin/editUserBank')
    async editUserBankByAdmin(@Req() req, @Body() body: BankAccountUserEditValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.editBankUserByAdmin(connection, body);
            return response('success', result);
        } catch(error) {
            return responseError(error.message, 500);
        }
    }

    @UseGuards(AdminAuthorizationGuard)
    @Post('admin/deleteUserBank')
    async deleteUserBankByAdmin(@Req() req, @Body() body: BankAccountUserDeleteValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.deleteUserBankByCode(connection, body);
            // untuk admin nanti dibuat log kedepannya kalau delete proses
            return response('success', result);
        } catch(error) {
            return responseError(error.message, 500);
        }
    }


    @UseGuards(AdminAuthorizationGuard)
    @Post('editCompanyBank')
    async editCompanyBank(@Req() req, @Body() body: BankAccountCompanyValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.editCompanyBank(connection, body);
            return response('success', result);
        } catch(error) {
            return responseError(error.message, 500);
        }
    }

    @UseGuards(AdminAuthorizationGuard)
    @Post('admin/fiat-balance-listing-users')
    async userFiatBalanceList(@Req() req) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.getFiatBalanceUsersList(connection);
            return response('success', result);
        } catch(error) {
            return responseError(error.message, 500);
        }
    }

    @UseGuards(AdminAuthorizationGuard)
    @Post('admin/fiat-balance-listing-users/detail')
    async userFiatBalanceDetail(@Req() req, @Body() body: FiatBalanceDetail) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.getFiatBalanceUserDetail(connection, body);
            return response('success', result);
        } catch(error) {
            return responseError(error.message, 500);
        }
    }

    @UseGuards(AdminAuthorizationGuard)
    @Post('request/withdraw/approve')
    async approveWithdraw(@Req() req, @Body() body: FiatWithdrawApproveValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.approveWithdrawRequest(connection, body);
            return response('success', result);
        } catch(error) {
            return responseError(error.message, 500);
        }
    }

    @UseGuards(AdminAuthorizationGuard)
    @Post('request/deposit/approve')
    async approveDeposit(@Req() req, @Body() body: FiatDepositApproveValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.approveDepositRequest(connection, body)
            return response('success', result);
        } catch(error) {
            return responseError(error.message, 500);
        }
    }


    @UseGuards(AdminAuthorizationGuard)
    @Post('request/deposit/reject')
    async rejectDeposit(@Req() req, @Body() body: FiatDepositRejectValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.rejectDepositRequest(connection, body);
            return response(result.message, result.success);
        } catch(error) {
            return responseError(error.message, 500);
        }
    }

    @UseGuards(AdminAuthorizationGuard)
    @Post('request/withdraw/reject')
    async rejectWithdraw(@Req() req, @Body() body: FiatWithdrawRejectValidator) {
        try {
            const connection = await createConnection(req.auth);
            const result = await this.fiatService.rejectWithdrawRequest(connection, body);
            return response(result.message, result.success);
        } catch(error) {
            return responseError(error.message, 500);
        }
    }
    
    
}