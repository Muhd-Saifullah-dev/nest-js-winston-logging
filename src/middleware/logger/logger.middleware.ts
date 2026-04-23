import { Inject, Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { WINSTON_MODULE_NEST_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  constructor(
    @Inject(WINSTON_MODULE_NEST_PROVIDER)
    private readonly logger: Logger,
  ) {}

  use(req: Request, res: Response, next: NextFunction) {
    const { method, url, originalUrl, body, params, query } = req;
    this.logger.info(`
      Incoming Request ,{  ${method}  ${url} 
      originalUrl:  - [ ${originalUrl} ] -
      body: ${JSON.stringify(body)}
      query: ${JSON.stringify(query)}
      params: ${JSON.stringify(params)}
    }
      
      `);
    next();
  }
}
