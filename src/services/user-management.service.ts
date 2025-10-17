import { Injectable } from '@nestjs/common';
import { error } from 'console';
import * as moment from "moment";
import { Config } from 'src/helpers/config.helper';
import { UserConnection } from 'src/helpers/database.helper';
import { currentDate, currentDateUnix } from 'src/helpers/date.helper';
import { consoleDebug } from 'src/helpers/log.helper';
import { sendWhatsAppMessage } from 'src/helpers/notification.helper';
import { Pagination, PaginationOptions } from 'src/helpers/pagination.helper';
import { createSHA256, getRandomAlphabet, randomInt, randomIntRange } from 'src/helpers/security.helper';
import { PhonePrefix } from 'src/models/phone_prefixes';
import { RegistrationTemp } from 'src/models/registration_temp';
import { Roles } from 'src/models/roles';
import { Session } from 'src/models/session';
import { User } from 'src/models/user';
import { AdminEdit, UserCredentials,
         UserDataEdit,
         UserDataEditSession,
         UserLogOut,
         UserRegistrationDto, 
         UserRegistrationTempDto, 
         UserRegistrationValidator, 
         UserResetPasswordDto, 
         UserResetPasswordManualDto, 
         UserResetResultManualDto, 
         UserSession 
} from 'src/validators/user-management.validator';
import { QueryRunner } from 'typeorm';
import { FiatService } from './fiat.service';

@Injectable()
export class UserManagementService {

  constructor(private fiatService: FiatService) {}

  async logIn(conn: UserConnection, userLoginData: UserCredentials): Promise<UserSession> {
    try {
        // db login operation

        const checkUser = await conn.db.getRepository(User).createQueryBuilder('u').where('u.phoneNumber =:phone', {phone: userLoginData.phoneNumber}).getOne();

        if (checkUser) {

            if (!checkUser.isActive) throw new Error('Akun ini telah dinonaktifkan berdasarkan regulasi. Silahkan hubungi admin untuk bantuannya');

            const pwdHashDb = checkUser.password // sha256 atau apa make get keynya
            const pwdHashLogin = await createSHA256(userLoginData.password, checkUser.keyCode); // di hash make ambil key dari checkuser obj
            // cocokin 
            if (pwdHashDb === pwdHashLogin) {
                // proses buat new session return
                // login auto delete session
                // nanti ada verifikasi ip tapi nextnya

                await conn.db.getRepository(Session).createQueryBuilder().delete().where('userId =:id', { id : checkUser.userId}).execute();
                const generatedSessionId = await this.createUseression(conn, checkUser.userNumber);
                const loggedInUser = new UserSession();
                loggedInUser.email = checkUser.email;
                loggedInUser.sessionId = generatedSessionId;
                loggedInUser.phoneNumber = checkUser.phoneNumber;
                loggedInUser.roleId = checkUser.roleId;
                loggedInUser.fullName = checkUser.fullName;

                const newSession = new Session();
                newSession.sessionId = generatedSessionId;
                newSession.userId = checkUser.userId;
                newSession.createdBy = checkUser.email;
                newSession.modifiedBy = checkUser.email;
                newSession.createdDate = await currentDate();
                newSession.modifiedDate = await currentDate();

                await conn.db.getRepository(Session).createQueryBuilder().insert().values(newSession).execute();

                // loggedInUser.username = checkUser.userNumber;

                return loggedInUser;
            } else {
                throw new Error('Password atau nomor telepon anda salah! Silahkan coba kembali');
            }
        } else {
          throw new Error('Silahkan cek kembali nomor telepon dan kata sandi atau password anda!');
        }
    } catch (error) {
        console.log(error);
        throw error;
        
    }
  }

  async logInAdmin(conn: UserConnection, userLoginData: UserCredentials) {
    try {
      // db login operation

      const checkUser = await conn.db.getRepository(User).createQueryBuilder('u').where('u.phoneNumber =:phone', { phone: userLoginData.phoneNumber })
      .andWhere('u.roleId in(:...ids)', {ids : [555, 777]})
      .getOne();

      if (checkUser) {

        if (!checkUser.isActive) throw new Error('This user has been disabled due to regulation. Please contact the administrator for further assistance');

        const pwdHashDb = checkUser.password // sha256 atau apa make get keynya
        const pwdHashLogin = await createSHA256(userLoginData.password, checkUser.keyCode); // di hash make ambil key dari checkuser obj
        // cocokin 
        if (pwdHashDb === pwdHashLogin) {
          // proses buat new session return
          // login auto delete session
          // nanti ada verifikasi ip tapi nextnya

          await conn.db.getRepository(Session).createQueryBuilder().delete().where('userId =:id', { id: checkUser.userId }).execute();
          const generatedSessionId = await this.createUseression(conn, checkUser.userNumber);
          const loggedInUser = new UserSession();
          loggedInUser.email = checkUser.email;
          loggedInUser.sessionId = generatedSessionId;
          loggedInUser.phoneNumber = checkUser.phoneNumber;

          const newSession = new Session();
          newSession.sessionId = generatedSessionId;
          newSession.userId = checkUser.userId;
          newSession.createdBy = checkUser.email;
          newSession.modifiedBy = checkUser.email;
          newSession.createdDate = await currentDate();
          newSession.modifiedDate = await currentDate();

          await conn.db.getRepository(Session).createQueryBuilder().insert().values(newSession).execute();

          // loggedInUser.username = checkUser.userNumber;

          return loggedInUser;
        } else {
          throw new Error('Wrong password or email! Please check the credential to log in');
        }
      }
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async logOut(conn: UserConnection, userSessionSave: UserLogOut) {
    try {

      // inject
      if (userSessionSave.phoneNumber) {
        const checkedUser = await conn.db.getRepository(User).createQueryBuilder('usr').where('usr.phoneNumber =:no', {no : userSessionSave.phoneNumber}).getOne();
        userSessionSave.userId = checkedUser.userId;
      } else if(userSessionSave.sessionId) {
        const session = await conn.db.getRepository(Session).createQueryBuilder('session').where('sessionId = :sess', {sess : userSessionSave.sessionId}).getOne();
        userSessionSave.userId = session.userId;
      }

      // throw error kalau user id aja gak dapet
      if (!userSessionSave.userId) throw new Error('Pengguna atau user yang telah masuk tidak ditemukan untuk menghapus sesinya. Tolong lakukan login ulang. Apabila masih terjadi, hubungi administrator untuk bantuannya');

      await conn.db.getRepository(Session).createQueryBuilder().delete().where('userId =:id ', {id : userSessionSave.userId}).execute();
      
      return 'success log out';
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async createAdminRegistrationCode() { // 6 digit
    try {
       const alphabet = await getRandomAlphabet(3, 26);
       const randomNumber = await randomIntRange(100, 999);

       return alphabet + randomNumber.toString();
    } catch (error) {
      throw error;
    }
  }

  // async registerUser(conn: UserConnection, data: UserRegistrationDto) {
  //   const queryRunner = await conn.db.createQueryRunner();
  //   try {
  //     await queryRunner.connect();
  //     await queryRunner.startTransaction();

  //     // validate yang sudah di kasih kode pada temp dicocokin
  //     if (!data.invitationCode) throw new Error('Kode invitasi tidak boleh kosong!');
      
  //     const reqTemp = await queryRunner.manager.getRepository(RegistrationTemp).createQueryBuilder('r')
  //     .where('r.phoneNoReg =:phoneconfirm', { phoneconfirm : data.phoneNumber })
  //     .andWhere('r.registrationCodeTemp =:codeconfirm', {codeconfirm : data.invitationCode}).getOne();

  //     if (!reqTemp) throw new Error('Tidak ada user yang melakukan pendaftaran sebelumnya. Pastikan nomor HP dan kode invitasi anda sesuai!');

  //     const existUser = await queryRunner.manager.getRepository(User).createQueryBuilder('user').where('user.email =:reqmail', {reqmail : data.email})
  //     .andWhere('user.phoneNumber =:phno', {phno : data.phoneNumber })
  //     .andWhere('user.email = :mail', {mail : data.email})
  //     .getOne();

  //     if (existUser) throw new Error('User telah terdaftar');

  //     const userKeySalt = await getRandomAlphabet(5, 26);
  //     const newUser = new User();
  //     const generatedUserNo = await this.generateUserNo(conn, data.userFullName);
  //     const generatedUserId = await this.generateUserId(conn);

  //     newUser.userId = generatedUserId;
  //     newUser.userNumber = generatedUserNo;
  //     newUser.fullName = data.userFullName;
  //     newUser.email = data.email;
  //     newUser.phoneNumber = data.phoneNumber;
  //     newUser.password = await createSHA256(data.passwordRegister, userKeySalt); // save hash operation
  //     newUser.registeredCode = reqTemp.registrationCodeTemp;
  //     newUser.roleId = 1; // normal user
  //     newUser.isActive = 1; // nanti perlu konfirmasi terkait adminnya gimana (tapi kayaknya auto aktif karena mesti dari admin)
  //     newUser.keyCode = userKeySalt;
  //     newUser.createdBy = 'system-registration';
  //     newUser.modifiedBy = 'system-registration';
  //     newUser.createdDate = moment().toDate();
  //     newUser.modifiedDate = moment().toDate();

  //     await queryRunner.manager.getRepository(User).createQueryBuilder().insert().values(newUser).execute();

  //     // buat balance fiat
  //     const balanceProcess = await this.fiatService.createInitialWalletBalance(queryRunner, generatedUserId);

  //     if (!balanceProcess?.message) throw new Error('Tidak dapat membuat balance fiat pada user baru!');

  //     await queryRunner.commitTransaction();
      
  //   } catch (error) {
  //       console.log(error);
  //       await queryRunner.rollbackTransaction();
  //       throw error;
  //   } finally {
  //     await queryRunner.release();
  //   }
  // }

  async registerUser(conn: UserConnection, data: UserRegistrationDto) {
  const queryRunner = await conn.db.createQueryRunner();
  try {
    await queryRunner.connect();
    await queryRunner.startTransaction();

    // Validate the provided invitation code
    if (!data.invitationCode) throw new Error('Kode invitasi tidak boleh kosong!');
    
    const reqTemp = await queryRunner.manager
      .getRepository(RegistrationTemp)
      .createQueryBuilder('r')
      .where('r.phoneNoReg = :phoneconfirm', { phoneconfirm: data.phoneNumber })
      .andWhere('r.registrationCodeTemp = :codeconfirm', { codeconfirm: data.invitationCode })
      .getOne();

    if (!reqTemp) throw new Error('Tidak ada user yang melakukan pendaftaran sebelumnya. Pastikan nomor HP dan kode invitasi anda sesuai!');

    const existUser = await queryRunner.manager
      .getRepository(User)
      .createQueryBuilder('user')
      .where('user.email = :reqmail', { reqmail: data.email })
      .andWhere('user.phoneNumber = :phno', { phno: data.phoneNumber })
      .getOne();

    if (existUser) throw new Error('User telah terdaftar');

    const userKeySalt = await getRandomAlphabet(5, 26);
    const newUser = new User();
    const generatedUserNo = await this.generateUserNo(conn, data.userFullName);
    const generatedUserId = await this.generateUserId(conn);

    newUser.userId = generatedUserId;
    newUser.userNumber = generatedUserNo;
    newUser.fullName = data.userFullName;
    newUser.email = data.email;
    newUser.phoneNumber = data.phoneNumber;
    newUser.password = await createSHA256(data.passwordRegister, userKeySalt); // save hash operation
    newUser.registeredCode = reqTemp.registrationCodeTemp;
    newUser.roleId = 1; // normal user
    newUser.isActive = 1; // auto-activate
    newUser.keyCode = userKeySalt;
    newUser.createdBy = 'system-registration';
    newUser.modifiedBy = 'system-registration';
    newUser.createdDate = moment().toDate();
    newUser.modifiedDate = moment().toDate();

    await queryRunner.manager.getRepository(User).createQueryBuilder().insert().values(newUser).execute();

    // Create fiat balance
    const balanceProcess = await this.fiatService.createInitialWalletBalance(queryRunner, generatedUserId);

    if (!balanceProcess?.message) throw new Error('Tidak dapat membuat balance fiat pada user baru!');

    // Delete the row from RegistrationTemp
    await queryRunner.manager
      .getRepository(RegistrationTemp)
      .createQueryBuilder()
      .delete()
      .where('phoneNoReg = :phoneconfirm', { phoneconfirm: data.phoneNumber })
      .andWhere('registrationCodeTemp = :codeconfirm', { codeconfirm: data.invitationCode })
      .execute();

    await queryRunner.commitTransaction();
  } catch (error) {
    console.error(error);
    await queryRunner.rollbackTransaction();
    throw error;
  } finally {
    await queryRunner.release();
  }
}


  // async sendWhatsAppNewRegistrationUserCode(conn: UserConnection, data: UserRegistrationValidator) {
  //   const queryRunner = await conn.db.createQueryRunner();
  //   try {
  //     await queryRunner.connect();
  //     await queryRunner.startTransaction();

  //     if (!data.phoneNumber) throw new Error('Nomor telepon tidak boleh kosong!');

  //     const userRegDbTemp = await queryRunner.manager.getRepository(RegistrationTemp).createQueryBuilder('temp')
  //     .where('temp.phoneNoReg =:phonetempreg', {phonetempreg : data.phoneNumber})
  //     .getOne();

  //     // cek kalo sebelumnya udah regis ya gak usah dikirim lagi
  //     const isActiveUser = await queryRunner.manager.getRepository(User).createQueryBuilder('u').where('u.phoneNumber =:ph', {ph : data.phoneNumber}).getOne();

  //     if (isActiveUser) throw new Error('Pengguna telah terdaftar sebelumnya. Tidak perlu membuat kode baru lagi!');

  //     userRegDbTemp.registrationCodeTemp = await this.createAdminRegistrationCode();
  //     userRegDbTemp.modifiedDate = moment().toDate();
  //     userRegDbTemp.modifiedBy = conn.email; // email admin

  //     await queryRunner.manager.getRepository(RegistrationTemp).createQueryBuilder().update().set(userRegDbTemp).where('phoneNoReg =:phone', {phone : data.phoneNumber}).execute();

  //     const signUpUrl = 'https://saxotrd.com/auth/signup';
  //     const messageReg = 'Selamat kamu berhasil didaftarkan nomornya di sistem saxo trading.\nNomor registrasi anda adalah:\n\n  *' + userRegDbTemp.registrationCodeTemp +'*'
  //     + ' \n\n\nSilahkan masuk ke url ini untuk melakukan registrasi lebih lanjut:\n\n http://saxotrd.com/auth/signup';
  //     const resultWhatsapp = await sendWhatsAppMessage(messageReg, data.phoneNumber);

  //     if (resultWhatsapp) {
  //       await queryRunner.commitTransaction();
  //       return true;
  //     } else {
  //       await queryRunner.rollbackTransaction();
  //       await consoleDebug('Tidak dapat membuat user karena hasil API whatsapp bermasalah', 'sendWhatsAppNewRegistrationUserCode');
  //       return false;
  //     }
      
  //   } catch (error) {
  //     await queryRunner.rollbackTransaction();
  //     await consoleDebug(error);
  //     throw error;
  //   } finally {
  //     await queryRunner.release();
  //   }
  // }

  // Generate registrationCode baru

  async sendWhatsAppNewRegistrationUserCode(conn: UserConnection, data: UserRegistrationValidator) {
    const queryRunner = await conn.db.createQueryRunner();
    try {
        await queryRunner.connect();
        await queryRunner.startTransaction();

        if (!data.phoneNumber) throw new Error('Nomor telepon tidak boleh kosong!');

        const userRegDbTemp = await queryRunner.manager.getRepository(RegistrationTemp).createQueryBuilder('temp')
            .where('temp.phoneNoReg = :phonetempreg', { phonetempreg: data.phoneNumber })
            .getOne();

        // cek kalo sebelumnya udah regis ya gak usah dikirim lagi
        const isActiveUser = await queryRunner.manager.getRepository(User)
            .createQueryBuilder('u')
            .where('u.phoneNumber = :ph', { ph: data.phoneNumber })
            .getOne();

        if (isActiveUser) throw new Error('Pengguna telah terdaftar sebelumnya. Tidak perlu membuat kode baru lagi!');

        userRegDbTemp.registrationCodeTemp = await this.createAdminRegistrationCode();
        userRegDbTemp.modifiedDate = moment().toDate();
        userRegDbTemp.modifiedBy = conn.email; // email admin

        await queryRunner.manager.getRepository(RegistrationTemp)
            .createQueryBuilder()
            .update()
            .set(userRegDbTemp)
            .where('phoneNoReg = :phone', { phone: data.phoneNumber })
            .execute();

        await queryRunner.commitTransaction();
        return true;
    } catch (error) {
        await queryRunner.rollbackTransaction();
        await consoleDebug(error);
        throw error;
    } finally {
        await queryRunner.release();
    }
}




  async confirmRegUser(conn: UserConnection, codeAdminReg: string) {
    try {
      const userRegDb = await conn.db.getRepository(User).createQueryBuilder('usr').where('usr.registeredCode =:admincode', {admincode : codeAdminReg})
      .getOne();

      if (userRegDb) {
        userRegDb.isActive = 1;
        userRegDb.modifiedBy = userRegDb.email + '-registration system';

        await conn.db.getRepository(User).createQueryBuilder().update().set(userRegDb).where('userId = :id', {id : userRegDb.userId}).execute();
        return true;
      } else {
        throw new Error('Terdapat error dalam proses registrasi. Silahkan hubungi administrator!');
      }
    } catch(error) {
      throw error;
    }
  }

  async registerAdmin(conn: UserConnection) {
    
  }


  // optional
  async registerSuperAdmin(conn: UserConnection) {

  }

  async createInvitationNumber() {
    const invitation = await getRandomAlphabet(6, 26, true);
    return invitation;

  }

  async createUseression(conn: UserConnection, userNo: string): Promise<string> {
      try {

        const currentStamp = await currentDateUnix();
        const randomNumber = await randomInt(10000);
        const userNoHash = (await createSHA256(userNo + currentStamp + randomNumber)).substring(0, 15);
        
        const strInitSession = userNoHash + currentStamp;
        return strInitSession;
      } catch (error) {
        console.log(error);
        throw new Error('Sesi tidak dapat dibuat');

      } 
  }


  // perlu dibuat buat get balance proses balance / wallet2 pas dibuat registrasi

  async generateUserId(conn: UserConnection) {
    try {
      let countUser = await conn.db.getRepository(User).createQueryBuilder('u').orderBy('u.userId', 'DESC').getMany();

      const finalCount = countUser.length + (countUser[0].userId) + 1;
      // const userIdGenerate = parseInt(moment().unix().toString() + (countUser++).toString()); // kedepannya pakai ini

      //return userIdGenerate;
      return finalCount;
    } catch (error) {
      throw error;
    }
  }

  async generateUserNo(conn: UserConnection, fullName: string) {
    try {

      const countUser = Number(await conn.db.getRepository(User).createQueryBuilder().getCount()) + 1;
      const timeId = moment().unix();

      let userNo = timeId.toString() + countUser + 1
      // const sha256id = await createSHA256(countUser.toString() + fullName, timeId.toString());

      return userNo;

    } catch (error) {
      throw error;
    }
  }

  async createOtpUser(queryRunner: QueryRunner) {
    try {
      
    } catch (error) {
      throw error;
    }
  }

  // admin functions
  
  async getUserList(conn: UserConnection, pagination?: PaginationOptions) {
    try {
      const users = await conn.db.getRepository(User).createQueryBuilder('u').select([
        'u.userId',
        'u.userNumber',
        'u.fullName',
        'u.phoneNumber',
        'u.email',
        //'u.keyCode',
        'u.registeredCode',
        'u.isActive',
        'u.handledBy',
        'u.adminNotes',
        'u.createdDate',
        'u.modifiedDate',
        'u.createdBy',
        'u.modifiedBy',
      ]).where('u.roleId not in(:...roles)', {roles : [555,777]});

      // if (pagination) {
      //   users.take(pagination.limit)
      //     .skip(pagination.queryPage);
      // }
      let usrdata: User[];
      let total: number;
      [usrdata, total] = await users.getManyAndCount();

      return {data : usrdata, total : total};
    } catch(error) {
      throw error;
    }
  }

  // nanti ini di limit aja bedain buat admin
  async getUserById(conn: UserConnection, userId: number, isDetail?: boolean) {
    try {
      const sql = await conn.db.getRepository(User).createQueryBuilder('u').where('u.userId =:usr', {usr : userId});

      if (!isDetail) { // kalau bukan detail gak usah semua
        await sql.select([
          'u.userId',
          'u.fullName',
          'u.phoneNumber',
          'u.email',
          'u.isActive',
        ]);
      }

      const userDb = await sql.getOne();
      if (!userDb) throw new Error('User atau pengguna tidak ditemukan!');

      return userDb;

    } catch (error) {
      console.log(error);
      throw error;
    }
  }
  
  async addUserByAdmin(conn: UserConnection, data: UserRegistrationDto) {
    const queryRunner = await conn.db.createQueryRunner();
    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();

      // check existing user

      const existDb = await queryRunner.manager.getRepository(User).createQueryBuilder('u').where('u.phoneNumber =:no', {no : data.phoneNumber}).getCount();
      if (existDb > 0) throw new error('Nomor telpon tersebut sudah terdaftar didalam sistem. Gunakan nomor telpon yang lain!');

      const userKeySalt = await getRandomAlphabet(5, 26);
      const generatedUserNo = await this.generateUserNo(conn, data.userFullName);

      // password random
      const generateRandomPassword = await randomInt(3000) + await getRandomAlphabet(7, 3, true);
      const hashGenerated = await createSHA256(generateRandomPassword, userKeySalt);

      const newAddUser = new User();
      newAddUser.userNumber = generatedUserNo;
      newAddUser.fullName = data.userFullName;
      newAddUser.email = data.email;
      newAddUser.phoneNumber = data.phoneNumber;
      newAddUser.password = hashGenerated
      newAddUser.registeredCode = await this.createAdminRegistrationCode();
      newAddUser.roleId = (data?.isAdmin === 1 ? 555 : 1 ); // normal user
      newAddUser.isActive = data.isActive; // mendingan dari front end dia mau di aktifin apa nggak langsung ada togglenya
      newAddUser.keyCode = userKeySalt;
      newAddUser.createdBy = conn.email;
      newAddUser.modifiedBy = conn.email;
      newAddUser.createdDate = moment().toDate();
      newAddUser.modifiedDate = moment().toDate();
      newAddUser.handledBy = conn.email;

      const messageReg = 'Selamat kamu berhasil didaftarkan nomornya di sistem saxo trading oleh admin.\nNomor registrasi anda adalah:\n\n  *' + newAddUser.registeredCode +'*'
      + ' \n\n\nUntuk Password yang telah tergenerate oleh system dimana admin tidak tahu adalah ' + generateRandomPassword +'\n\nSilahkan login ke dalam system saxo anda.' ;
      // const resultWhatsapp = await sendWhatsAppMessage(messageReg, data.phoneNumber);

      //if (resultWhatsapp) {
        await queryRunner.manager.getRepository(User).createQueryBuilder().insert().values(newAddUser).execute();
        await queryRunner.commitTransaction();
  
        return {
          status: 'Successfully add new user by admin',
          email : data.email,
          passwordRegister : generateRandomPassword,
          isAdmin: (data?.isAdmin === 1 ? 'admin' : 'normal user'),
        };
      // } else {
      //   await queryRunner.rollbackTransaction();
      //   throw new Error('Gagal untuk melakukan pengiriman tambah user ke nomor telepon! Silahkan coba lagi atau hubungi administrator');
      // }
    } catch (error) {
      console.log(error);
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async editUserBySession(conn: UserConnection, data: UserDataEditSession) {
    const queryRunner = await conn.db.createQueryRunner();
    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();

      const updatedUser = await queryRunner.manager.getRepository(User).createQueryBuilder('u')
      .where('u.userId =:id', {id : conn.userId})
      .getOne();

      updatedUser.fullName = data.fullName;
      updatedUser.email = data.email;
      // updatedUser.password = await createSHA256(data.password, updatedUser.keyCode);
      updatedUser.phoneNumber = data.phoneNumber;
      updatedUser.modifiedBy = conn.email;
      updatedUser.modifiedDate = moment().toDate();

      await queryRunner.manager.getRepository(User).createQueryBuilder().update().set(updatedUser)
      .where('userId = :id', {id : conn.userId})
      .execute();

      await queryRunner.commitTransaction();

      return 'success';
    } catch(error) {
      await consoleDebug(error);
      throw error;
    }
  }

  async getAdminList(conn: UserConnection, pagination?: PaginationOptions) {
    try {
      const savedAdmin = await conn.db.getRepository(User).createQueryBuilder('u')
      .where('u.roleId in(:...r)', {r : [555,777]});

      // if (pagination) {
      //   savedAdmin.take(pagination.limit)
      //   .skip(pagination.queryPage);
      // }

      let total: number;
      let result: User[] = [];

      // [result, total]= await savedAdmin.getManyAndCount();

      result = await savedAdmin.getMany();
      return result;
      // return {data: result, total : total};

    } catch (error) {
      throw error;
    }
  }

  async editAdminInternal(conn: UserConnection, data: AdminEdit) { // bisa ganti roles juga
    const queryRunner = await conn.db.createQueryRunner();
    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();

      const adminData = await queryRunner.manager.getRepository(User).createQueryBuilder('u').where('u.userId =:id', {id : data.userId})
      .andWhere('u.roleId in(:...r)', {r : [555,777]})
      .getOne();

      if (!adminData) throw new Error('User ID not found for the admin!');

      adminData.isActive = data.isActive;
      adminData.roleId = data.roleId;
      adminData.modifiedDate = moment().toDate();
      adminData.modifiedBy = conn.email;

      await queryRunner.manager.getRepository(User).createQueryBuilder().update().set(adminData).where('userId =:usr', {usr : data.userId}).execute();

      await queryRunner.commitTransaction();

      return 'success update admin!';
    } catch (error) {
      console.log(error);
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async editUserByAdmin(conn: UserConnection, data: UserDataEdit) {
    const queryRunner = await conn.db.createQueryRunner();
    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();

      const updatedUser = await queryRunner.manager.getRepository(User).createQueryBuilder('u').where('u.userId =:id', {id : data.userId})
      .getOne();

      if (!updatedUser) throw new Error ('User tidak ditemukan untuk dilakukan perubahan');

      // bisa edit password gak admin? mestinga gausah
      updatedUser.fullName = data.userFullName;
      updatedUser.email = data.email;
      updatedUser.isActive =data.isActive;
      updatedUser.phoneNumber = data.phoneNumber;
      updatedUser.modifiedBy = conn.email;
      updatedUser.modifiedDate = moment().toDate();

      await queryRunner.manager.getRepository(User).createQueryBuilder().update().set(updatedUser).where('userId = :id', {id : data.userId}).execute();

      await queryRunner.commitTransaction();
      return 'success';
    } catch(error) {
      await consoleDebug(error, 'editUserByAdmin', data);
      throw error;
    }
  }

  // listing admin untuk register temp
  async getRegistrationTempProcess(conn: UserConnection, pagination?: any) {
    try {
      const tempList = await conn.db.getRepository(RegistrationTemp).createQueryBuilder('temp').orderBy('temp.modifiedDate', 'DESC');
      
      // if (pagination) {
      //   tempList.take(pagination.limit)
      //     .skip(pagination.queryPage);
      // }
      // let regTempData: RegistrationTemp[] = [];
      let regTempData = await tempList.getMany();
      let total: number;

      // [regTempData, total] = await tempList.getManyAndCount();

      return regTempData;

      // return {data :regTempData, total : total};
      
    } catch (error) {
      await consoleDebug(error);
      throw error;
    }
  }

  // better nanti dikasih timeout dan scheduler buat remove temp dari created date
  // halang spam nanti
  async registrationTempPhoneProcess(conn: UserConnection, phoneNumber: string): Promise<UserRegistrationTempDto> {
    const queryRunner = await conn.db.createQueryRunner();
    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();

      const result = new UserRegistrationTempDto();
      const tempRegExist = await conn.db.getRepository(RegistrationTemp).createQueryBuilder('temp')
      .where('temp.phoneNoReg =:no', {no : phoneNumber}).getCount();

      const confirmedUserExist = await conn.db.getRepository(User).createQueryBuilder('user').where('user.phoneNumber = :ph', {ph : phoneNumber}).getCount();

      result.phoneNumber = phoneNumber;
      if (tempRegExist >= 1 || confirmedUserExist >= 1) {
        result.available = false;
      } else {
        
        const tempUser = new RegistrationTemp();
        tempUser.phoneNoReg = phoneNumber;
        tempUser.registrationCodeTemp = null; // tunggu admin send whatsapp
        tempUser.createdDate = moment().toDate();
        tempUser.modifiedDate = moment().toDate();
        tempUser.createdBy = 'system';
        tempUser.modifiedBy = 'system';
        
        await queryRunner.manager.getRepository(RegistrationTemp).createQueryBuilder().insert().values(tempUser).execute();

        // const messageReg = 'Selamat kamu berhasil didaftarkan nomornya di sistem saxo trading.\nNomor registrasi anda adalah:\n\n  *' + tempUser.registrationCodeTemp +'*'
        // + ' \n\nSilahkan masuk ke url ini untuk melakukan registrasi lebih lanjut:\n https://saxotrd.com/auth/signup';
        // const resultWhatsapp = await sendWhatsAppMessage(messageReg, phoneNumber);

        // console.log('hasil whatsapp');
        // console.log(resultWhatsapp);

        // if (resultWhatsapp) {
          result.available = true;
          result.registrationCode = tempUser.registrationCodeTemp;
        // } else {
        //   throw new Error('The invitation has not send. please try it again later');
        // }

        
      }
      await queryRunner.commitTransaction();
      return result;
    } catch (error) {
      await consoleDebug(error);
      await queryRunner.rollbackTransaction();
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async resetPasswordBySelfUser(conn: UserConnection, data: UserResetPasswordDto) {
    const queryRunner = await conn.db.createQueryRunner();
    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();

      const resetUser = await queryRunner.manager.getRepository(User).createQueryBuilder('u')
      .where('u.phoneNumber =:no', {no : data.phoneNumber})
      .andWhere('u.isActive = 1')
      .getOne();
      
      if (!resetUser) throw new Error('User tidak terdaftar!');

      const generateRandomPassword = await randomInt(3000) + await getRandomAlphabet(7, 3, true);
      const hashGenerated = await createSHA256(generateRandomPassword, resetUser.keyCode);

      // update reset password
      resetUser.password = hashGenerated;
      await queryRunner.manager.getRepository(User).createQueryBuilder().update().set(resetUser)
      .where('userId =:id', {id : resetUser.userId}).execute();

      // info ke user
      const msg = 'Hi ' + resetUser.fullName +', sistem kami telah membantu kamu untuk melakukan penggantian atau reset password. Silahkan gunakan password dari sistem dimana admin juga tidak dapat mengetahui passwordnya.\n\n'
      + generateRandomPassword +'\n\nUntuk password, kami sarankan untuk segera mengganti password yang lebih mudah diingat dan aman demi kenyamanan pengguna trading Saxo. Terima kasih!';
      const whatsappResult = await sendWhatsAppMessage(msg, resetUser.phoneNumber);

      if (whatsappResult) {
        await queryRunner.commitTransaction();
        return 'success send reset password';
      } else {
        await queryRunner.rollbackTransaction();
        throw new Error ('Gagal untuk melakukan reset password! Silahkan coba kembali');
      }

    } catch (error) {
      await queryRunner.rollbackTransaction();
      console.log(error);
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async resetPassword(conn: UserConnection, data: UserResetPasswordDto) {
    const queryRunner = await conn.db.createQueryRunner();
    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();

      const resetUser = await queryRunner.manager.getRepository(User).createQueryBuilder('u').where('u.userId =:id', {id : data.userId})
      .getOne();

      const generateRandomPassword = await randomInt(3000) + await getRandomAlphabet(7, 3, true);
      const hashGenerated = await createSHA256(generateRandomPassword, resetUser.keyCode);

      resetUser.password = hashGenerated;
      await queryRunner.manager.getRepository(User).createQueryBuilder().update().set(resetUser)
      .where('userId =:id', {id : resetUser.userId}).execute();

      // info ke user
      const msg = 'Hi ' + resetUser.fullName +', admin telah membantu kamu untuk melakukan penggantian atau reset password. Silahkan gunakan password dari sistem dimana admin juga tidak dapat mengetahui passwordnya.\n\n'
      + generateRandomPassword +'\n\nUntuk password, kami sarankan untuk segera mengganti password yang lebih mudah diingat dan aman demi kenyamanan pengguna trading Saxo. Terima kasih!';
      const whatsappResult = await sendWhatsAppMessage(msg, resetUser.phoneNumber);

      if (whatsappResult) {
        await queryRunner.commitTransaction();
        return 'success send reset password';
      } else {
        throw new Error ('Failed to send reset password! Please try again');
      }

    } catch (error) {
      await queryRunner.rollbackTransaction();
      console.log(error);
      throw error;
    } finally {
      await queryRunner.release();
    }
  }

  async resetPasswordManual(conn: UserConnection, data: UserResetPasswordManualDto): Promise<UserResetResultManualDto> {
    const queryRunner = await conn.db.createQueryRunner();
    const result = new UserResetResultManualDto();
    try {
      await queryRunner.connect();
      await queryRunner.startTransaction();

      let resetUser: User;
      
      if (data.userId) {
        resetUser = await queryRunner.manager.getRepository(User).createQueryBuilder('u').where('u.userId =:id', {id : data.userId})
        .getOne();
      } else if (data.email) {
        resetUser = await queryRunner.manager.getRepository(User).createQueryBuilder('u').where('u.email =:mail', {mail : data.userId})
        .getOne();
      } else {
        throw new Error('Data untuk reset user password harus ada! Tidak boleh kosong!');
      }

      if (!resetUser) throw new Error('data user tidak ditemukan. Pastikan user ID atau email user untuk reset password benar!');

      const generateRandomPassword = await randomInt(3000) + await getRandomAlphabet(7, 3, true);
      const hashGenerated = await createSHA256(generateRandomPassword, resetUser.keyCode);

      resetUser.password = hashGenerated;
      await queryRunner.manager.getRepository(User).createQueryBuilder().update().set(resetUser)
      .where('userId =:id', {id : resetUser.userId}).execute();

      // info manual user
      result.email = resetUser.email;
      result.status = 'Success Reset Password';
      result.userId = resetUser.userId;
      result.newPassword = generateRandomPassword;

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

  async getPhonePrefixes(conn: UserConnection) {
    try {
      const prefix = await conn.db.getRepository(PhonePrefix).createQueryBuilder().getMany();
      return prefix;
    } catch (error) {
      console.log(error);
      throw error;
    }
  }

  async getAccessLevelBySession(conn: UserConnection) {
    try {
      const role = await conn.db.getRepository(Roles).createQueryBuilder('r').where('r.roleId =:id', {id : conn.userId}).getOne();

      if (!role) throw new Error('Error ketika mengambil role!');
      return {
        'roleId' : role.roleId,
        'name' : role.roleName,
      };

    } catch (error) {
      throw error;
    }
  }

  async sessionExpiredCheck(conn: UserConnection) {
    try {

      const sessionDb = await conn.db.getRepository(Session).createQueryBuilder('s').where('s.sessionId =:id', {id : conn.sessionId}).getOne();

      const estimatedExpired = moment(sessionDb.startActiveTime).add(12, 'hours');

      if (moment() < estimatedExpired) {
        return true;
      } else {
        return false;
      }

    } catch(error) {
      throw error;
    }
    
  }
}
