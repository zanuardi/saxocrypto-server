import { CanActivate, ExecutionContext, HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { createConnection } from "src/helpers/database.helper";
import { ErrorMessageHelper } from "src/helpers/errormessage.helper";
import { Roles } from "src/models/roles";
import { Session } from "src/models/session";
import { User } from "src/models/user";
// import { SecurityHelper } from "src/helpers/security.helper";
// import { Helper } from "src/helper";


@Injectable()
export class AdminAuthorizationGuard implements CanActivate {
    constructor(private reflector: Reflector,) { }
    async canActivate(context: ExecutionContext): Promise<boolean> {
        
        const request = context.switchToHttp().getRequest();

        // untuk development
        if (request.header('dev_chronome') === 'yes') {
            return true; // by pass development function auth
        } else {
            const conn = await createConnection();
            const sessionId = request.header('authorization');
            // buat proses admin biasa disini
            
            const accessData = await conn.db.getRepository(Session).createQueryBuilder('session')
            .innerJoinAndMapOne('session.user', User, 'user', 'session.userId = user.userId')
            .innerJoinAndMapOne('user.role', Roles, 'role', 'user.roleId = role.roleId')
            .where('session.sessionId = :token', {token : sessionId})
            .andWhere('user.roleId in(:...adminallowed)', {adminallowed : [555, 777]}) // hak akses admin yang bisa allow
            .andWhere('user.isActive = 1')
            .getOne();

            if (accessData) {
                return true;
            } else {
                throw new HttpException({message : ErrorMessageHelper.UNAUTHORIZED}, HttpStatus.FORBIDDEN);
            }

        }
    }
}