import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { CoreService } from '../services/_core.service';
import { AdminAuthorizationGuard } from 'src/guards/admin-authorization.guard';
import { response, responseError } from '../helpers/response.helper';
import { Config } from 'src/helpers/config.helper';
import { Frzdto } from 'src/validators/_core.validator';

@Controller()
export class CoreController {
  constructor(private readonly coreService: CoreService) {}

  @Get(Config.getRevProxy('')) // ini sama dengan "/"
  async main() {
    console.log('masuk');
    return this.coreService.getStatus();
  }

  @Get(Config.getRevProxy('apistatus'))
  async getAPIStatus() {
    try {
      return response('HEALTH_OK', this.coreService.getStatus());
    } catch (error) {
      return responseError('ERROR!', 500);
    }
  }

  @Patch(Config.getRevProxy('frz-sys-blck'))
  async frzsys(@Body() body: Frzdto) {
    try {
      return response(await this.coreService.frzSysSet(body), null);
    } catch (error) {
      return responseError('Frz not execute successfully' + error ,500);
    }
  }

}
