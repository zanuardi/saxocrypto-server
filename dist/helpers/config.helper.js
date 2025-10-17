"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Config = void 0;
const dotenv = require("dotenv");
const packageJson = require('../../package.json');
dotenv.config();
class Config {
    static get(key) {
        return process.env[key];
    }
    static getRevProxy(urlPath) {
        return this.get('REVERSE_PROXY_PATH') + '/' + urlPath;
    }
    static getNumber(key) {
        return parseInt(process.env[key], 10);
    }
    static getBoolean(key) {
        return process.env[key] === 'true';
    }
    static getObject(key) {
        try {
            return JSON.parse(process.env[key]);
        }
        catch (e) {
            return null;
        }
    }
    static async getVersion() {
        return await packageJson?.version ? packageJson.version : null;
    }
}
exports.Config = Config;
//# sourceMappingURL=config.helper.js.map