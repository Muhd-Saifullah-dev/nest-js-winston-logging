import * as winston from 'winston';
import { WinstonModule } from 'nest-winston';

export const winstonLogger = WinstonModule.createLogger({
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.colorize(),
        winston.format.printf(({ level, message, timestamp,...meta}) => {
          return `${timestamp} [${level}]: ${message} ${Object.keys(meta).length?JSON.stringify(meta): ""}`;
        }),
      ),
    }),
    new winston.transports.File({
      filename: 'logs/error.logs',
      level: 'error',
    }),
    new winston.transports.File({
      filename: 'logs/combined.log',
    }),
  ],
});
