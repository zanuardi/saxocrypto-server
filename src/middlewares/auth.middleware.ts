import { HttpException, HttpStatus, Injectable, NestMiddleware } from '@nestjs/common';
import { ErrorMessageHelper } from 'src/helpers/errormessage.helper';
import { createConnection } from 'src/helpers/database.helper';
import { Session } from 'src/models/session';
import { Config } from 'src/helpers/config.helper';
import { UserManagementService } from 'src/services/user-management.service';
import { CoreService } from 'src/services/_core.service';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private userManagementService: UserManagementService, private coreService: CoreService) { }

  async use(req: any, res: any, next: any) {

    await this.coreService.frzSys();

    console.log('masuk auth middle ware');
    // console.log(req);
    const isDevelopment = Config.get('SYSTEM_DEPLOYMENT') === 'DEVELOPMENT' ? true : false;
    const authorization = req.header('Authorization'); // login log out exclude aja

    if (!authorization && !isDevelopment) {
      throw new HttpException({ message: ErrorMessageHelper.EXPIRED_TOKEN }, 401);
    }

    try {
      // cari sesinya dulu buat nanti diterusin ke controller sisanya
      const conn = await createConnection();
      const userSession = await conn.db.getRepository(Session).createQueryBuilder('s')
        .where('s.sessionId =:accessToken', {accessToken : authorization }).getOne();

      if (!userSession) throw new HttpException({ message: ErrorMessageHelper.UNAUTHORIZED }, 401);

      // cek session expired
      // if (await this.userManagementService.sessionExpiredCheck(conn) === false) {
      //   throw new HttpException({ message: ErrorMessageHelper.EXPIRED_TIME }, 401);
      // }

      req.auth = authorization;
      next();
    } catch (e) {
      console.log(e);
      throw new HttpException({ message: ErrorMessageHelper.FAILED_SESSION_CHECK }, 401);
    }
  }
}
