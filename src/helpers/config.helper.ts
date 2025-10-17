import * as dotenv from 'dotenv';
const packageJson = require('../../package.json');

dotenv.config();

export class Config {
  static get(key: string): string {
    return process.env[key];
  }

  static getRevProxy(urlPath: string) { // sudah include / ya
    return this.get('REVERSE_PROXY_PATH') + '/' + urlPath;
  }

  static getNumber(key: string): number {
    return parseInt(process.env[key], 10);
  }

  static getBoolean(key: string): boolean {
    return process.env[key] === 'true';
  }

  static getObject<T>(key: string): T {
    try {
      return JSON.parse(process.env[key]) as T;
    } catch (e) {
      return null;
    }
  }

  static async getVersion() {
    return await packageJson?.version ? packageJson.version : null;
  }
}
