import { Connection, DataSource } from 'typeorm';
import { Config } from './config.helper';
import { Session } from 'src/models/session';
import { User } from 'src/models/user';
import { connections } from 'src/main';


export async function initDB() {
    console.log('Connecting to database');
    console.log(Config.get('PORT'));
    console.log(Config.get('DATABASE_NANE'));
    // nanti dipecah pake koneksi dev juga kalau development
    const dataSource = new DataSource({
        type: "mysql",
        host: Config.get('DB_HOST'),
        port: Number(Config.get('DB_PORT')),
        username: Config.get('DB_USERNAME'),
        password: Config.get('DB_PASSWORD'),
        database: Config.get('DATABASE_NANE'),
        entities: [__dirname + '../../models/*{.ts,.js}',
        ],
        synchronize: false,
    });

    return await dataSource.initialize();
}
export const getDB = async () => {
    try {
        console.log('Connecting to database');
        console.log(Config.get('PORT'));
        console.log(Config.get('DATABASE_NANE'));
        return await connections.get('saxodb');
    } catch (error) {
        console.log(' --- FAILED CONNECT TO DATABASE !!!!');
        console.log(error);
    }
}

export const createConnection = async (sessionId?: string) => {
    const databaseInitialCreate = await getDB();
    if (sessionId) {
        // ambil info user untuk injek objek
        const userSession = await databaseInitialCreate.getRepository(Session).createQueryBuilder('session')
        .innerJoinAndMapOne('session.user', User, 'user', 'session.userId = user.userId')
        .where('session.sessionId =:id', {id : sessionId})
        .select([
            'session.sessionId',
            'session.userId',
            'user',
        ]).getOne();

        console.log('dibawah user sesssion');

        if (!userSession) throw new Error('session not found. Please re login!')

        const userData = await databaseInitialCreate.getRepository(User).createQueryBuilder('u')
        .where('u.userId = :id', {id : userSession.userId})
        .getOne();

        return new UserConnection(databaseInitialCreate, userSession.user.email, userData.roleId, userSession.userId, userSession.sessionId);

    } else {
        return new UserConnection(databaseInitialCreate);
    }
}

export class UserConnection {
    db: DataSource;
    email: string;
    roleId: number; // akses level koneksi session
    userId: number;
    sessionId: string;
    

    constructor(ds: DataSource, email?: string, roleId?: number, userId?: number, sessionId?: string) {
        this.db = ds;
        this.email = email;
        this.roleId = roleId
        this.userId = userId;
        this.sessionId = sessionId;
    }
}

