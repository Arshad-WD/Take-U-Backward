import createError from 'http-errors';
import { verifyAccessToekn } from '../utils/jwt';

export function requireAuth(req, _res, next){
    try{
        const header = req.header.authorization || '';
        const token = header.startsWith('Bearer ') ? header.slice(7) : null; 
        if(!token) throw createError(401, 'Missing authorization');

        const payload = verifyAccessToekn(token);
        req.user = { id: payload.sub, role: payload.role };
        next();
    }catch(err){
        next(createError(401, 'Invalid or expired to token'));
    }
}

export function requireRole(...roles){
    return (req, _res, next ) => {
        if(!req.user || !roles.includes(req.user.role)){
            return next(createError(403, 'Forbidden'))
        }
        next();
    }
}