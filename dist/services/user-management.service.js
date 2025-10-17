"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserManagementService = void 0;
const common_1 = require("@nestjs/common");
const console_1 = require("console");
const moment = require("moment");
const date_helper_1 = require("../helpers/date.helper");
const log_helper_1 = require("../helpers/log.helper");
const notification_helper_1 = require("../helpers/notification.helper");
const security_helper_1 = require("../helpers/security.helper");
const phone_prefixes_1 = require("../models/phone_prefixes");
const registration_temp_1 = require("../models/registration_temp");
const roles_1 = require("../models/roles");
const session_1 = require("../models/session");
const user_1 = require("../models/user");
const user_management_validator_1 = require("../validators/user-management.validator");
const fiat_service_1 = require("./fiat.service");
let UserManagementService = class UserManagementService {
    constructor(fiatService) {
        this.fiatService = fiatService;
    }
    async logIn(conn, userLoginData) {
        try {
            const checkUser = await conn.db.getRepository(user_1.User).createQueryBuilder('u').where('u.phoneNumber =:phone', { phone: userLoginData.phoneNumber }).getOne();
            if (checkUser) {
                if (!checkUser.isActive)
                    throw new Error('Akun ini telah dinonaktifkan berdasarkan regulasi. Silahkan hubungi admin untuk bantuannya');
                const pwdHashDb = checkUser.password;
                const pwdHashLogin = await (0, security_helper_1.createSHA256)(userLoginData.password, checkUser.keyCode);
                if (pwdHashDb === pwdHashLogin) {
                    await conn.db.getRepository(session_1.Session).createQueryBuilder().delete().where('userId =:id', { id: checkUser.userId }).execute();
                    const generatedSessionId = await this.createUseression(conn, checkUser.userNumber);
                    const loggedInUser = new user_management_validator_1.UserSession();
                    loggedInUser.email = checkUser.email;
                    loggedInUser.sessionId = generatedSessionId;
                    loggedInUser.phoneNumber = checkUser.phoneNumber;
                    loggedInUser.roleId = checkUser.roleId;
                    loggedInUser.fullName = checkUser.fullName;
                    const newSession = new session_1.Session();
                    newSession.sessionId = generatedSessionId;
                    newSession.userId = checkUser.userId;
                    newSession.createdBy = checkUser.email;
                    newSession.modifiedBy = checkUser.email;
                    newSession.createdDate = await (0, date_helper_1.currentDate)();
                    newSession.modifiedDate = await (0, date_helper_1.currentDate)();
                    await conn.db.getRepository(session_1.Session).createQueryBuilder().insert().values(newSession).execute();
                    return loggedInUser;
                }
                else {
                    throw new Error('Password atau nomor telepon anda salah! Silahkan coba kembali');
                }
            }
            else {
                throw new Error('Silahkan cek kembali nomor telepon dan kata sandi atau password anda!');
            }
        }
        catch (error) {
            console.log(error);
            throw error;
        }
    }
    async logInAdmin(conn, userLoginData) {
        try {
            const checkUser = await conn.db.getRepository(user_1.User).createQueryBuilder('u').where('u.phoneNumber =:phone', { phone: userLoginData.phoneNumber })
                .andWhere('u.roleId in(:...ids)', { ids: [555, 777] })
                .getOne();
            if (checkUser) {
                if (!checkUser.isActive)
                    throw new Error('This user has been disabled due to regulation. Please contact the administrator for further assistance');
                const pwdHashDb = checkUser.password;
                const pwdHashLogin = await (0, security_helper_1.createSHA256)(userLoginData.password, checkUser.keyCode);
                if (pwdHashDb === pwdHashLogin) {
                    await conn.db.getRepository(session_1.Session).createQueryBuilder().delete().where('userId =:id', { id: checkUser.userId }).execute();
                    const generatedSessionId = await this.createUseression(conn, checkUser.userNumber);
                    const loggedInUser = new user_management_validator_1.UserSession();
                    loggedInUser.email = checkUser.email;
                    loggedInUser.sessionId = generatedSessionId;
                    loggedInUser.phoneNumber = checkUser.phoneNumber;
                    const newSession = new session_1.Session();
                    newSession.sessionId = generatedSessionId;
                    newSession.userId = checkUser.userId;
                    newSession.createdBy = checkUser.email;
                    newSession.modifiedBy = checkUser.email;
                    newSession.createdDate = await (0, date_helper_1.currentDate)();
                    newSession.modifiedDate = await (0, date_helper_1.currentDate)();
                    await conn.db.getRepository(session_1.Session).createQueryBuilder().insert().values(newSession).execute();
                    return loggedInUser;
                }
                else {
                    throw new Error('Wrong password or email! Please check the credential to log in');
                }
            }
        }
        catch (error) {
            console.log(error);
            throw error;
        }
    }
    async logOut(conn, userSessionSave) {
        try {
            if (userSessionSave.phoneNumber) {
                const checkedUser = await conn.db.getRepository(user_1.User).createQueryBuilder('usr').where('usr.phoneNumber =:no', { no: userSessionSave.phoneNumber }).getOne();
                userSessionSave.userId = checkedUser.userId;
            }
            else if (userSessionSave.sessionId) {
                const session = await conn.db.getRepository(session_1.Session).createQueryBuilder('session').where('sessionId = :sess', { sess: userSessionSave.sessionId }).getOne();
                userSessionSave.userId = session.userId;
            }
            if (!userSessionSave.userId)
                throw new Error('Pengguna atau user yang telah masuk tidak ditemukan untuk menghapus sesinya. Tolong lakukan login ulang. Apabila masih terjadi, hubungi administrator untuk bantuannya');
            await conn.db.getRepository(session_1.Session).createQueryBuilder().delete().where('userId =:id ', { id: userSessionSave.userId }).execute();
            return 'success log out';
        }
        catch (error) {
            console.log(error);
            throw error;
        }
    }
    async createAdminRegistrationCode() {
        try {
            const alphabet = await (0, security_helper_1.getRandomAlphabet)(3, 26);
            const randomNumber = await (0, security_helper_1.randomIntRange)(100, 999);
            return alphabet + randomNumber.toString();
        }
        catch (error) {
            throw error;
        }
    }
    async registerUser(conn, data) {
        const queryRunner = await conn.db.createQueryRunner();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            if (!data.invitationCode)
                throw new Error('Kode invitasi tidak boleh kosong!');
            const reqTemp = await queryRunner.manager
                .getRepository(registration_temp_1.RegistrationTemp)
                .createQueryBuilder('r')
                .where('r.phoneNoReg = :phoneconfirm', { phoneconfirm: data.phoneNumber })
                .andWhere('r.registrationCodeTemp = :codeconfirm', { codeconfirm: data.invitationCode })
                .getOne();
            if (!reqTemp)
                throw new Error('Tidak ada user yang melakukan pendaftaran sebelumnya. Pastikan nomor HP dan kode invitasi anda sesuai!');
            const existUser = await queryRunner.manager
                .getRepository(user_1.User)
                .createQueryBuilder('user')
                .where('user.email = :reqmail', { reqmail: data.email })
                .andWhere('user.phoneNumber = :phno', { phno: data.phoneNumber })
                .getOne();
            if (existUser)
                throw new Error('User telah terdaftar');
            const userKeySalt = await (0, security_helper_1.getRandomAlphabet)(5, 26);
            const newUser = new user_1.User();
            const generatedUserNo = await this.generateUserNo(conn, data.userFullName);
            const generatedUserId = await this.generateUserId(conn);
            newUser.userId = generatedUserId;
            newUser.userNumber = generatedUserNo;
            newUser.fullName = data.userFullName;
            newUser.email = data.email;
            newUser.phoneNumber = data.phoneNumber;
            newUser.password = await (0, security_helper_1.createSHA256)(data.passwordRegister, userKeySalt);
            newUser.registeredCode = reqTemp.registrationCodeTemp;
            newUser.roleId = 1;
            newUser.isActive = 1;
            newUser.keyCode = userKeySalt;
            newUser.createdBy = 'system-registration';
            newUser.modifiedBy = 'system-registration';
            newUser.createdDate = moment().toDate();
            newUser.modifiedDate = moment().toDate();
            await queryRunner.manager.getRepository(user_1.User).createQueryBuilder().insert().values(newUser).execute();
            const balanceProcess = await this.fiatService.createInitialWalletBalance(queryRunner, generatedUserId);
            if (!balanceProcess?.message)
                throw new Error('Tidak dapat membuat balance fiat pada user baru!');
            await queryRunner.manager
                .getRepository(registration_temp_1.RegistrationTemp)
                .createQueryBuilder()
                .delete()
                .where('phoneNoReg = :phoneconfirm', { phoneconfirm: data.phoneNumber })
                .andWhere('registrationCodeTemp = :codeconfirm', { codeconfirm: data.invitationCode })
                .execute();
            await queryRunner.commitTransaction();
        }
        catch (error) {
            console.error(error);
            await queryRunner.rollbackTransaction();
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async sendWhatsAppNewRegistrationUserCode(conn, data) {
        const queryRunner = await conn.db.createQueryRunner();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            if (!data.phoneNumber)
                throw new Error('Nomor telepon tidak boleh kosong!');
            const userRegDbTemp = await queryRunner.manager.getRepository(registration_temp_1.RegistrationTemp).createQueryBuilder('temp')
                .where('temp.phoneNoReg = :phonetempreg', { phonetempreg: data.phoneNumber })
                .getOne();
            const isActiveUser = await queryRunner.manager.getRepository(user_1.User)
                .createQueryBuilder('u')
                .where('u.phoneNumber = :ph', { ph: data.phoneNumber })
                .getOne();
            if (isActiveUser)
                throw new Error('Pengguna telah terdaftar sebelumnya. Tidak perlu membuat kode baru lagi!');
            userRegDbTemp.registrationCodeTemp = await this.createAdminRegistrationCode();
            userRegDbTemp.modifiedDate = moment().toDate();
            userRegDbTemp.modifiedBy = conn.email;
            await queryRunner.manager.getRepository(registration_temp_1.RegistrationTemp)
                .createQueryBuilder()
                .update()
                .set(userRegDbTemp)
                .where('phoneNoReg = :phone', { phone: data.phoneNumber })
                .execute();
            await queryRunner.commitTransaction();
            return true;
        }
        catch (error) {
            await queryRunner.rollbackTransaction();
            await (0, log_helper_1.consoleDebug)(error);
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async confirmRegUser(conn, codeAdminReg) {
        try {
            const userRegDb = await conn.db.getRepository(user_1.User).createQueryBuilder('usr').where('usr.registeredCode =:admincode', { admincode: codeAdminReg })
                .getOne();
            if (userRegDb) {
                userRegDb.isActive = 1;
                userRegDb.modifiedBy = userRegDb.email + '-registration system';
                await conn.db.getRepository(user_1.User).createQueryBuilder().update().set(userRegDb).where('userId = :id', { id: userRegDb.userId }).execute();
                return true;
            }
            else {
                throw new Error('Terdapat error dalam proses registrasi. Silahkan hubungi administrator!');
            }
        }
        catch (error) {
            throw error;
        }
    }
    async registerAdmin(conn) {
    }
    async registerSuperAdmin(conn) {
    }
    async createInvitationNumber() {
        const invitation = await (0, security_helper_1.getRandomAlphabet)(6, 26, true);
        return invitation;
    }
    async createUseression(conn, userNo) {
        try {
            const currentStamp = await (0, date_helper_1.currentDateUnix)();
            const randomNumber = await (0, security_helper_1.randomInt)(10000);
            const userNoHash = (await (0, security_helper_1.createSHA256)(userNo + currentStamp + randomNumber)).substring(0, 15);
            const strInitSession = userNoHash + currentStamp;
            return strInitSession;
        }
        catch (error) {
            console.log(error);
            throw new Error('Sesi tidak dapat dibuat');
        }
    }
    async generateUserId(conn) {
        try {
            let countUser = await conn.db.getRepository(user_1.User).createQueryBuilder('u').orderBy('u.userId', 'DESC').getMany();
            const finalCount = countUser.length + (countUser[0].userId) + 1;
            return finalCount;
        }
        catch (error) {
            throw error;
        }
    }
    async generateUserNo(conn, fullName) {
        try {
            const countUser = Number(await conn.db.getRepository(user_1.User).createQueryBuilder().getCount()) + 1;
            const timeId = moment().unix();
            let userNo = timeId.toString() + countUser + 1;
            return userNo;
        }
        catch (error) {
            throw error;
        }
    }
    async createOtpUser(queryRunner) {
        try {
        }
        catch (error) {
            throw error;
        }
    }
    async getUserList(conn, pagination) {
        try {
            const users = await conn.db.getRepository(user_1.User).createQueryBuilder('u').select([
                'u.userId',
                'u.userNumber',
                'u.fullName',
                'u.phoneNumber',
                'u.email',
                'u.registeredCode',
                'u.isActive',
                'u.handledBy',
                'u.adminNotes',
                'u.createdDate',
                'u.modifiedDate',
                'u.createdBy',
                'u.modifiedBy',
            ]).where('u.roleId not in(:...roles)', { roles: [555, 777] });
            let usrdata;
            let total;
            [usrdata, total] = await users.getManyAndCount();
            return { data: usrdata, total: total };
        }
        catch (error) {
            throw error;
        }
    }
    async getUserById(conn, userId, isDetail) {
        try {
            const sql = await conn.db.getRepository(user_1.User).createQueryBuilder('u').where('u.userId =:usr', { usr: userId });
            if (!isDetail) {
                await sql.select([
                    'u.userId',
                    'u.fullName',
                    'u.phoneNumber',
                    'u.email',
                    'u.isActive',
                ]);
            }
            const userDb = await sql.getOne();
            if (!userDb)
                throw new Error('User atau pengguna tidak ditemukan!');
            return userDb;
        }
        catch (error) {
            console.log(error);
            throw error;
        }
    }
    async addUserByAdmin(conn, data) {
        const queryRunner = await conn.db.createQueryRunner();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            const existDb = await queryRunner.manager.getRepository(user_1.User).createQueryBuilder('u').where('u.phoneNumber =:no', { no: data.phoneNumber }).getCount();
            if (existDb > 0)
                throw new console_1.error('Nomor telpon tersebut sudah terdaftar didalam sistem. Gunakan nomor telpon yang lain!');
            const userKeySalt = await (0, security_helper_1.getRandomAlphabet)(5, 26);
            const generatedUserNo = await this.generateUserNo(conn, data.userFullName);
            const generateRandomPassword = await (0, security_helper_1.randomInt)(3000) + await (0, security_helper_1.getRandomAlphabet)(7, 3, true);
            const hashGenerated = await (0, security_helper_1.createSHA256)(generateRandomPassword, userKeySalt);
            const newAddUser = new user_1.User();
            newAddUser.userNumber = generatedUserNo;
            newAddUser.fullName = data.userFullName;
            newAddUser.email = data.email;
            newAddUser.phoneNumber = data.phoneNumber;
            newAddUser.password = hashGenerated;
            newAddUser.registeredCode = await this.createAdminRegistrationCode();
            newAddUser.roleId = (data?.isAdmin === 1 ? 555 : 1);
            newAddUser.isActive = data.isActive;
            newAddUser.keyCode = userKeySalt;
            newAddUser.createdBy = conn.email;
            newAddUser.modifiedBy = conn.email;
            newAddUser.createdDate = moment().toDate();
            newAddUser.modifiedDate = moment().toDate();
            newAddUser.handledBy = conn.email;
            const messageReg = 'Selamat kamu berhasil didaftarkan nomornya di sistem saxo trading oleh admin.\nNomor registrasi anda adalah:\n\n  *' + newAddUser.registeredCode + '*'
                + ' \n\n\nUntuk Password yang telah tergenerate oleh system dimana admin tidak tahu adalah ' + generateRandomPassword + '\n\nSilahkan login ke dalam system saxo anda.';
            await queryRunner.manager.getRepository(user_1.User).createQueryBuilder().insert().values(newAddUser).execute();
            await queryRunner.commitTransaction();
            return {
                status: 'Successfully add new user by admin',
                email: data.email,
                passwordRegister: generateRandomPassword,
                isAdmin: (data?.isAdmin === 1 ? 'admin' : 'normal user'),
            };
        }
        catch (error) {
            console.log(error);
            await queryRunner.rollbackTransaction();
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async editUserBySession(conn, data) {
        const queryRunner = await conn.db.createQueryRunner();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            const updatedUser = await queryRunner.manager.getRepository(user_1.User).createQueryBuilder('u')
                .where('u.userId =:id', { id: conn.userId })
                .getOne();
            updatedUser.fullName = data.fullName;
            updatedUser.email = data.email;
            updatedUser.phoneNumber = data.phoneNumber;
            updatedUser.modifiedBy = conn.email;
            updatedUser.modifiedDate = moment().toDate();
            await queryRunner.manager.getRepository(user_1.User).createQueryBuilder().update().set(updatedUser)
                .where('userId = :id', { id: conn.userId })
                .execute();
            await queryRunner.commitTransaction();
            return 'success';
        }
        catch (error) {
            await (0, log_helper_1.consoleDebug)(error);
            throw error;
        }
    }
    async getAdminList(conn, pagination) {
        try {
            const savedAdmin = await conn.db.getRepository(user_1.User).createQueryBuilder('u')
                .where('u.roleId in(:...r)', { r: [555, 777] });
            let total;
            let result = [];
            result = await savedAdmin.getMany();
            return result;
        }
        catch (error) {
            throw error;
        }
    }
    async editAdminInternal(conn, data) {
        const queryRunner = await conn.db.createQueryRunner();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            const adminData = await queryRunner.manager.getRepository(user_1.User).createQueryBuilder('u').where('u.userId =:id', { id: data.userId })
                .andWhere('u.roleId in(:...r)', { r: [555, 777] })
                .getOne();
            if (!adminData)
                throw new Error('User ID not found for the admin!');
            adminData.isActive = data.isActive;
            adminData.roleId = data.roleId;
            adminData.modifiedDate = moment().toDate();
            adminData.modifiedBy = conn.email;
            await queryRunner.manager.getRepository(user_1.User).createQueryBuilder().update().set(adminData).where('userId =:usr', { usr: data.userId }).execute();
            await queryRunner.commitTransaction();
            return 'success update admin!';
        }
        catch (error) {
            console.log(error);
            await queryRunner.rollbackTransaction();
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async editUserByAdmin(conn, data) {
        const queryRunner = await conn.db.createQueryRunner();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            const updatedUser = await queryRunner.manager.getRepository(user_1.User).createQueryBuilder('u').where('u.userId =:id', { id: data.userId })
                .getOne();
            if (!updatedUser)
                throw new Error('User tidak ditemukan untuk dilakukan perubahan');
            updatedUser.fullName = data.userFullName;
            updatedUser.email = data.email;
            updatedUser.isActive = data.isActive;
            updatedUser.phoneNumber = data.phoneNumber;
            updatedUser.modifiedBy = conn.email;
            updatedUser.modifiedDate = moment().toDate();
            await queryRunner.manager.getRepository(user_1.User).createQueryBuilder().update().set(updatedUser).where('userId = :id', { id: data.userId }).execute();
            await queryRunner.commitTransaction();
            return 'success';
        }
        catch (error) {
            await (0, log_helper_1.consoleDebug)(error, 'editUserByAdmin', data);
            throw error;
        }
    }
    async getRegistrationTempProcess(conn, pagination) {
        try {
            const tempList = await conn.db.getRepository(registration_temp_1.RegistrationTemp).createQueryBuilder('temp').orderBy('temp.modifiedDate', 'DESC');
            let regTempData = await tempList.getMany();
            let total;
            return regTempData;
        }
        catch (error) {
            await (0, log_helper_1.consoleDebug)(error);
            throw error;
        }
    }
    async registrationTempPhoneProcess(conn, phoneNumber) {
        const queryRunner = await conn.db.createQueryRunner();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            const result = new user_management_validator_1.UserRegistrationTempDto();
            const tempRegExist = await conn.db.getRepository(registration_temp_1.RegistrationTemp).createQueryBuilder('temp')
                .where('temp.phoneNoReg =:no', { no: phoneNumber }).getCount();
            const confirmedUserExist = await conn.db.getRepository(user_1.User).createQueryBuilder('user').where('user.phoneNumber = :ph', { ph: phoneNumber }).getCount();
            result.phoneNumber = phoneNumber;
            if (tempRegExist >= 1 || confirmedUserExist >= 1) {
                result.available = false;
            }
            else {
                const tempUser = new registration_temp_1.RegistrationTemp();
                tempUser.phoneNoReg = phoneNumber;
                tempUser.registrationCodeTemp = null;
                tempUser.createdDate = moment().toDate();
                tempUser.modifiedDate = moment().toDate();
                tempUser.createdBy = 'system';
                tempUser.modifiedBy = 'system';
                await queryRunner.manager.getRepository(registration_temp_1.RegistrationTemp).createQueryBuilder().insert().values(tempUser).execute();
                result.available = true;
                result.registrationCode = tempUser.registrationCodeTemp;
            }
            await queryRunner.commitTransaction();
            return result;
        }
        catch (error) {
            await (0, log_helper_1.consoleDebug)(error);
            await queryRunner.rollbackTransaction();
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async resetPasswordBySelfUser(conn, data) {
        const queryRunner = await conn.db.createQueryRunner();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            const resetUser = await queryRunner.manager.getRepository(user_1.User).createQueryBuilder('u')
                .where('u.phoneNumber =:no', { no: data.phoneNumber })
                .andWhere('u.isActive = 1')
                .getOne();
            if (!resetUser)
                throw new Error('User tidak terdaftar!');
            const generateRandomPassword = await (0, security_helper_1.randomInt)(3000) + await (0, security_helper_1.getRandomAlphabet)(7, 3, true);
            const hashGenerated = await (0, security_helper_1.createSHA256)(generateRandomPassword, resetUser.keyCode);
            resetUser.password = hashGenerated;
            await queryRunner.manager.getRepository(user_1.User).createQueryBuilder().update().set(resetUser)
                .where('userId =:id', { id: resetUser.userId }).execute();
            const msg = 'Hi ' + resetUser.fullName + ', sistem kami telah membantu kamu untuk melakukan penggantian atau reset password. Silahkan gunakan password dari sistem dimana admin juga tidak dapat mengetahui passwordnya.\n\n'
                + generateRandomPassword + '\n\nUntuk password, kami sarankan untuk segera mengganti password yang lebih mudah diingat dan aman demi kenyamanan pengguna trading Saxo. Terima kasih!';
            const whatsappResult = await (0, notification_helper_1.sendWhatsAppMessage)(msg, resetUser.phoneNumber);
            if (whatsappResult) {
                await queryRunner.commitTransaction();
                return 'success send reset password';
            }
            else {
                await queryRunner.rollbackTransaction();
                throw new Error('Gagal untuk melakukan reset password! Silahkan coba kembali');
            }
        }
        catch (error) {
            await queryRunner.rollbackTransaction();
            console.log(error);
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async resetPassword(conn, data) {
        const queryRunner = await conn.db.createQueryRunner();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            const resetUser = await queryRunner.manager.getRepository(user_1.User).createQueryBuilder('u').where('u.userId =:id', { id: data.userId })
                .getOne();
            const generateRandomPassword = await (0, security_helper_1.randomInt)(3000) + await (0, security_helper_1.getRandomAlphabet)(7, 3, true);
            const hashGenerated = await (0, security_helper_1.createSHA256)(generateRandomPassword, resetUser.keyCode);
            resetUser.password = hashGenerated;
            await queryRunner.manager.getRepository(user_1.User).createQueryBuilder().update().set(resetUser)
                .where('userId =:id', { id: resetUser.userId }).execute();
            const msg = 'Hi ' + resetUser.fullName + ', admin telah membantu kamu untuk melakukan penggantian atau reset password. Silahkan gunakan password dari sistem dimana admin juga tidak dapat mengetahui passwordnya.\n\n'
                + generateRandomPassword + '\n\nUntuk password, kami sarankan untuk segera mengganti password yang lebih mudah diingat dan aman demi kenyamanan pengguna trading Saxo. Terima kasih!';
            const whatsappResult = await (0, notification_helper_1.sendWhatsAppMessage)(msg, resetUser.phoneNumber);
            if (whatsappResult) {
                await queryRunner.commitTransaction();
                return 'success send reset password';
            }
            else {
                throw new Error('Failed to send reset password! Please try again');
            }
        }
        catch (error) {
            await queryRunner.rollbackTransaction();
            console.log(error);
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async resetPasswordManual(conn, data) {
        const queryRunner = await conn.db.createQueryRunner();
        const result = new user_management_validator_1.UserResetResultManualDto();
        try {
            await queryRunner.connect();
            await queryRunner.startTransaction();
            let resetUser;
            if (data.userId) {
                resetUser = await queryRunner.manager.getRepository(user_1.User).createQueryBuilder('u').where('u.userId =:id', { id: data.userId })
                    .getOne();
            }
            else if (data.email) {
                resetUser = await queryRunner.manager.getRepository(user_1.User).createQueryBuilder('u').where('u.email =:mail', { mail: data.userId })
                    .getOne();
            }
            else {
                throw new Error('Data untuk reset user password harus ada! Tidak boleh kosong!');
            }
            if (!resetUser)
                throw new Error('data user tidak ditemukan. Pastikan user ID atau email user untuk reset password benar!');
            const generateRandomPassword = await (0, security_helper_1.randomInt)(3000) + await (0, security_helper_1.getRandomAlphabet)(7, 3, true);
            const hashGenerated = await (0, security_helper_1.createSHA256)(generateRandomPassword, resetUser.keyCode);
            resetUser.password = hashGenerated;
            await queryRunner.manager.getRepository(user_1.User).createQueryBuilder().update().set(resetUser)
                .where('userId =:id', { id: resetUser.userId }).execute();
            result.email = resetUser.email;
            result.status = 'Success Reset Password';
            result.userId = resetUser.userId;
            result.newPassword = generateRandomPassword;
            await queryRunner.commitTransaction();
            return result;
        }
        catch (error) {
            await queryRunner.rollbackTransaction();
            console.log(error);
            throw error;
        }
        finally {
            await queryRunner.release();
        }
    }
    async getPhonePrefixes(conn) {
        try {
            const prefix = await conn.db.getRepository(phone_prefixes_1.PhonePrefix).createQueryBuilder().getMany();
            return prefix;
        }
        catch (error) {
            console.log(error);
            throw error;
        }
    }
    async getAccessLevelBySession(conn) {
        try {
            const role = await conn.db.getRepository(roles_1.Roles).createQueryBuilder('r').where('r.roleId =:id', { id: conn.userId }).getOne();
            if (!role)
                throw new Error('Error ketika mengambil role!');
            return {
                'roleId': role.roleId,
                'name': role.roleName,
            };
        }
        catch (error) {
            throw error;
        }
    }
    async sessionExpiredCheck(conn) {
        try {
            const sessionDb = await conn.db.getRepository(session_1.Session).createQueryBuilder('s').where('s.sessionId =:id', { id: conn.sessionId }).getOne();
            const estimatedExpired = moment(sessionDb.startActiveTime).add(12, 'hours');
            if (moment() < estimatedExpired) {
                return true;
            }
            else {
                return false;
            }
        }
        catch (error) {
            throw error;
        }
    }
};
exports.UserManagementService = UserManagementService;
exports.UserManagementService = UserManagementService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [fiat_service_1.FiatService])
], UserManagementService);
//# sourceMappingURL=user-management.service.js.map