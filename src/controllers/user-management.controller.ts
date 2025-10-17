import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { AdminAuthorizationGuard } from 'src/guards/admin-authorization.guard';
import { response, responseError, responsePage } from '../helpers/response.helper';
import { UserManagementService } from 'src/services/user-management.service';
import { createConnection } from 'src/helpers/database.helper';
import { AdminEdit, UserCredentials, UserDataEdit, UserDataEditSession, UserDetailValidator, UserLogOut, UserRegistrationDto, UserRegistrationValidator, UserResetPasswordDto, UserResetPasswordManualDto } from 'src/validators/user-management.validator';
import { SuperAdminAuthorizationGuard } from 'src/guards/superadmin-authorization.guard';
import { createPaginationOptions } from 'src/helpers/pagination.helper';
import { Config } from 'src/helpers/config.helper';

@Controller(Config.getRevProxy('user'))
export class UserManagementController {
  constructor(private readonly userManagementService: UserManagementService) {}

  @Post('login')
  async logIn(@Req() req, @Body() body: UserCredentials) {
    try {
      const connection = await createConnection();
      const result = await this.userManagementService.logIn(connection, body);
      return response('success login process', result);
    } catch (error) {
      return responseError(error.message, 500);
    }
  }

  @Post('/admin/login')
  async logInAdmin(@Req() req, @Body() body: UserCredentials) {
    try {
      const connection = await createConnection();
      const result = await this.userManagementService.logIn(connection, body);
      return response('success login process', result);
    } catch (error) {
      return responseError(error.message, 500);
    }
  }

  @Post('logout')
  async logOut(@Req() req, @Body() body: UserLogOut) {
    try {
      const connection = await createConnection();
      const result = this.userManagementService.logOut(connection, body);
      return response('success', result);
    } catch (error) {
      return responseError(error.message, 500);
    }
  }

  @Post('registration/user-reg')
  async normalUserRegistration(@Req() req, @Body() body: UserRegistrationDto) {
    try {
        const connection = await createConnection();
        const result = await this.userManagementService.registerUser(connection, body);
        return response('user registration process', result);
    } catch (error) {
        return responseError(error.message, 500);
    }
  }

  @Post('registration/number-check')
  async registrationTemp(@Req() req, @Body() body: UserRegistrationDto) {
    try {
      console.log('masuk reg check');
        const connection = await createConnection();
        const result = await this.userManagementService.registrationTempPhoneProcess(connection, body.phoneNumber);
        return response('success', result);
    } catch (error) {
        return responseError(error.message, 500);
    }
  }

  @Get('phone-prefix')
  async getUserPhoneCountryCode(@Req() req) {
    try {
      const connection = await createConnection();
      const result = await this.userManagementService.getPhonePrefixes(connection);
      return response('success', result);
    } catch (error) {
      return responseError(error.message, 500);
    }
  }

  @Post('loggeduser-info')
  async getLoggedUserInfoBySession(@Req() req, @Body() body: UserDetailValidator) {
    try {
      const connection = await createConnection(req.auth);
      const result = await this.userManagementService.getUserById(connection, connection.userId, body.isDetail);
      return result;
    } catch(error) {
      return responseError(error.message, 500);
    }
  }

  @Patch('edit-profile')
  async editUserBySession(@Req() req, @Body() body: UserDataEditSession) {
    try {
      const connection = await createConnection(req.auth);
      const result = await this.userManagementService.editUserBySession(connection, body);
      return response('success', result);
    } catch (error) {
      return responseError(error.message, 500);
    }
  }

  @Post('getDetails')
  async getUserDetailByIdParam(@Req() req, @Body() body: UserDetailValidator) {
    try {
      const connection = await createConnection(req.auth);
      const result = await this.userManagementService.getUserById(connection, body.userId, body.isDetail);
      return result;
    } catch(error) {
      return responseError(error.message, 500);
    }
  }
  // admin area API

  @UseGuards(AdminAuthorizationGuard)
  @Post('admin/users/getList')
  async getAllUserList(@Req() req) {
    try {
      const connection = await createConnection(req.auth);
      const pagination = createPaginationOptions(req);

      const result = await this.userManagementService.getUserList(connection, pagination);
      return response('listing user for admin', result.data);
      // return responsePage(result.data, result.total, pagination);
    } catch(error) {
      return responseError(error.message, 500);
    }
  }

  @UseGuards(AdminAuthorizationGuard)
  @Post('admin/users/temp/getList')
  async getAllUserListTemp(@Req() req) {
    try {
      const connection = await createConnection(req.auth);
      const pagination = createPaginationOptions(req);
      const result = await this.userManagementService.getRegistrationTempProcess(connection, pagination);
      return response('registration temp list success', result);
    } catch (error) {
      return responseError(error.message, 500);
    }
  }

  @UseGuards(AdminAuthorizationGuard)
  @Patch('admin/users/edit')
  async editUserByAdmin(@Req() req, @Body() body: UserDataEdit) {
    try {
      const connection = await createConnection(req.auth);
      const result = await this.userManagementService.editUserByAdmin(connection, body);
      return response('success', result);
    } catch (error) {
      return responseError(error.message, 500);
    }
  }

  @UseGuards(AdminAuthorizationGuard)
  @Post('admin/users/reset-password/')
  async resetPasswordUser(@Req() req, @Body() body: UserResetPasswordDto) {
    try {
      const connection = await createConnection(req.auth);
      const result = await this.userManagementService.resetPassword(connection, body);
      return response('success', result);
    } catch (error) {
      return responseError(error.message, 500);
    }
  }


  @UseGuards(AdminAuthorizationGuard)
  @Post('admin/users/reset-password-manual/')
  async resetPasswordUserManual(@Req() req, @Body() body: UserResetPasswordManualDto) {
    try {
      const connection = await createConnection(req.auth);
      const result = await this.userManagementService.resetPasswordManual(connection, body);
      return response('success', result);
    } catch (error) {
      return responseError(error.message, 500);
    }
  }

  // normal user
  @UseGuards(AdminAuthorizationGuard)
  @Post('admin/users/add')
  async addUserByAdmin(@Req() req, @Body() body: UserRegistrationDto) {
    try {
      const connection = await createConnection(req.auth);
      const result = await this.userManagementService.addUserByAdmin(connection, body);
      return response('success', result);
    } catch(error) {
      return responseError(error.message, 500);
    }
  }

  @Get('registration/confirm/:adminregiscodeuser')
  async userRegistrationConfirm(@Param('adminregiscodeuser') adminRegCode: string, @Req() req) {
    try {
      const connection = await createConnection();
      const result = await this.userManagementService.confirmRegUser(connection, adminRegCode);
      return response('success', result);
    } catch (error) {
      return responseError(error.message, 500);
    }
  }

  @Post('forgot-password')
  async resetPasswordUserByNo(@Req() req, @Body() body: UserResetPasswordDto) {
    try {
      const connection = await createConnection(req.auth);
      const result = await this.userManagementService.resetPasswordBySelfUser(connection, body);
      return response('success', result);
    } catch (error) {
      return responseError(error.message, 500);
    }
  }

  @UseGuards(AdminAuthorizationGuard)
  @Post('admin/users/send-wa-code')
  async sendWhatsappNewMemberRegCode(@Req() req, @Body() body: UserRegistrationValidator) {
    try {
      const connection = await createConnection(req.auth);
      const result = await this.userManagementService.sendWhatsAppNewRegistrationUserCode(connection, body);
      if (result) {
        return response('Berhasil mengirim kode invitasi registrasi ke pengguna baru!', null);
      } else {
        return response('Gagal mengirim kode invitasi registrasi ke pengguna baru', null);
      }
    } catch(error) {
      return responseError(error.message, 500);
    }
  }

  @Post('getAccessLevel')
  async getAccessRoleLevel(@Req() req) {
    try {
      const connection = await createConnection(req.auth);
      const result = await this.userManagementService.getAccessLevelBySession(connection);
      return response('success', result);
    } catch (error) {
      return responseError(error.message, 500);
    }
  }

  @UseGuards(SuperAdminAuthorizationGuard)
  @Post('superadmin/admin-list')
  async getAdminListing(@Req() req) {
    try {
      const connection = await createConnection(req.auth);
      const pagination = createPaginationOptions(req);
      const result = await this.userManagementService.getAdminList(connection, pagination);
      return response('success get superadmin and admin list', result);
    } catch (error) {
      return responseError(error.messsage, 500);
    }
  }

  @UseGuards(SuperAdminAuthorizationGuard)
  @Post('superadmin/edit-admin')
  async editAdmin(@Req() req, @Body() body: AdminEdit) {
    try {
      const connection = await createConnection(req.auth);
      const result = await this.userManagementService.editAdminInternal(connection, body);
      return response('success', result);
    } catch (error) {
      return responseError(error.message, 500);
    }
  }

  @UseGuards(SuperAdminAuthorizationGuard)
  @Get('/apistatus')
  async getAPIStatus() {
    return response('success', {'responseteststatus' : 'good'});
  }
}
