import { HttpException, Injectable } from '@nestjs/common';
import { Config } from 'src/helpers/config.helper';
import { ErrorMessageHelper } from 'src/helpers/errormessage.helper';
import { Frzdto } from 'src/validators/_core.validator';

@Injectable()
export class CoreService {
  async getStatus() {
    return {
      message: 'S_Crypto_server',
      version: await Config.getVersion(),
      uptime_seconds: process.uptime(),
      uptime_mins: process.uptime()/60,
      uptime_hour: process.uptime()/3600
    };
  }

  async frzSysSet(dt: Frzdto) {
    GlobalService.frz = dt.fr;
    return 'frz updated';
  }

  async frzSys() {
    console.log('masuk frz');
    if (GlobalService.frz === 1) {
      console.log('true');
      throw new HttpException({ message: ErrorMessageHelper.FRZ }, 502);
    }
  }
}

export class GlobalService {
  static frz: number = 0;
}