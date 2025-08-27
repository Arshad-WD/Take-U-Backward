import  createError from 'http-errors';
import logger from '../config/logger';

export function notFound(_req, res, next){
    next(createError(404, 'Route not Found'));
}

export function errorHandler(err, _req, res, _next){
    const status = err.status || err.statusCode || 500;
    const message = err.message || 'Internal Server Error';
    const payload = { message };

    if(status >= 500 ) logger.error({ err }, 'Unhandled error');

    res.status(status).json(payload);
}