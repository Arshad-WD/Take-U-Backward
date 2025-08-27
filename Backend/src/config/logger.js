import pino, { transport } from 'pino';
import env from './env.js';

const logger = pino({
    level: env.isProd ? 'info' : 'debug',
    transport: env.isProd ? undefined : { target: 'pino-pretty'}
});

export default logger;