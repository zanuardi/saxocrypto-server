"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserConnection = exports.createConnection = exports.getDB = void 0;
exports.initDB = initDB;
const typeorm_1 = require("typeorm");
const config_helper_1 = require("./config.helper");
const session_1 = require("../models/session");
const user_1 = require("../models/user");
const main_1 = require("../main");
async function initDB() {
    console.log('Connecting to database');
    console.log(config_helper_1.Config.get('PORT'));
    console.log(config_helper_1.Config.get('DATABASE_NANE'));
    const dataSource = new typeorm_1.DataSource({
        type: "mysql",
        host: config_helper_1.Config.get('DB_HOST'),
        port: Number(config_helper_1.Config.get('DB_PORT')),
        username: config_helper_1.Config.get('DB_USERNAME'),
        password: config_helper_1.Config.get('DB_PASSWORD'),
        database: config_helper_1.Config.get('DATABASE_NANE'),
        entities: [__dirname + '../../models/*{.ts,.js}',
        ],
        synchronize: false,
    });
    return await dataSource.initialize();
}
const getDB = async () => {
    try {
        console.log('Connecting to database');
        console.log(config_helper_1.Config.get('PORT'));
        console.log(config_helper_1.Config.get('DATABASE_NANE'));
        return await main_1.connections.get('saxodb');
    }
    catch (error) {
        console.log(' --- FAILED CONNECT TO DATABASE !!!!');
        console.log(error);
    }
};
exports.getDB = getDB;
const createConnection = async (sessionId) => {
    const databaseInitialCreate = await (0, exports.getDB)();
    if (sessionId) {
        const userSession = await databaseInitialCreate.getRepository(session_1.Session).createQueryBuilder('session')
            .innerJoinAndMapOne('session.user', user_1.User, 'user', 'session.userId = user.userId')
            .where('session.sessionId =:id', { id: sessionId })
            .select([
            'session.sessionId',
            'session.userId',
            'user',
        ]).getOne();
        console.log('dibawah user sesssion');
        if (!userSession)
            throw new Error('session not found. Please re login!');
        const userData = await databaseInitialCreate.getRepository(user_1.User).createQueryBuilder('u')
            .where('u.userId = :id', { id: userSession.userId })
            .getOne();
        return new UserConnection(databaseInitialCreate, userSession.user.email, userData.roleId, userSession.userId, userSession.sessionId);
    }
    else {
        return new UserConnection(databaseInitialCreate);
    }
};
exports.createConnection = createConnection;
class UserConnection {
    constructor(ds, email, roleId, userId, sessionId) {
        this.db = ds;
        this.email = email;
        this.roleId = roleId;
        this.userId = userId;
        this.sessionId = sessionId;
    }
}
exports.UserConnection = UserConnection;
//# sourceMappingURL=database.helper.js.map