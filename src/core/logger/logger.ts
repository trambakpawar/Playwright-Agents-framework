import { createLogger, format, transports } from 'winston';
import { config } from '../../../config/config.js';

export const logger = createLogger({
  level: config.LOG_LEVEL,
  defaultMeta: { service: 'playwright-api-framework' },
  format: format.combine(format.errors({ stack: true }), format.timestamp(), format.json()),
  transports: [new transports.Console()],
});
