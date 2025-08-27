import createError from 'http-errors';
import User from '../models/User.js';
import { hashPassword, verifyPassword } from '../utils/crypto.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/jwt.js';
import env from '../config/env.js';

function setRefreshCookie(res, token){
    res.cookie('refresh_token', token, {
        secure: env.isProd ? 'strict': 'lax',
        path: 'api/auth/refresh',
        maxAge: 100 * 60 * 60 * 24 * 30  //30d 
    });
}

export const register = async (req, res, next ) => {
try{
    const exist = await User.findOne({ $or: [{email},{ username }]});
    if (exist) throw createError(409, 'User already exists');

    const passwordHash = await hashPassword(password);
    const user  = await User.create({ username, email, passwordHash});

    const access = signAccessToken({ sub: user.id, role:user.role });
    const refresh = signRefreshToken({ sub: user.id, role: user.role, tv:user.tokenVersion });

    setRefreshCookie(res, refresh);
}catch(err){
    next(err);
}
};

export const login = async (req, res, next) => {
    try{
        const {emailOrUsername, password } = req.body;
        const user = await User.findOne(
            emailOrUsername.includes('@') ? { email: emailOrUsername} : {username: emailOrUsername }
        );

        if(!user) throw createError(401, 'Invalid creadentials');

        const ok = await verifyPassword(password, user.passwordHash);
        if(!ok) throw createError(401, 'Invalid credentails');

        const access = signAccessToken({ sub: user.id,role: user.role});
        const refresh = signRefreshToken({ sub: user.id, role: user.role, tv: user.tokenVersion });

        setRefreshCookie(res, refresh);
        res.json({ accessToken: access, user: {id: user.id, username: user.username,email: user.email, role: user.role}});
    }catch(err){
        next(err);
    }
};

export const refresh = async (req, res, next) => {
    try{
        const token = req.cookie?.refresh_token;
        if(!token) throw createError(401, 'Missing refresh token');

        const payload = verifyRefreshToken(token);
        const user = await User.findById(payload.sub);
        if(!user || user.tokenVersion !== (payload.tv ?? 0)) throw createError(401, 'Invalid refresh token');

        const access =  signAccessToken({ sub: user.id, role: user.role});
        const newRefresh = signRefreshToken({ sub: user.id, role: user.role, tv: user.tokenVersion });
        setRefreshCookie(res, newRefresh);

        res.json({ accessToken: access});
    } catch(err){
        next(create(401, 'invalid or expired refresh token'));

    }
};

export const logout = async (_req, res) => {
  // Optional: rotate tokenVersion to invalidate all outstanding refresh tokens
  res.clearCookie('refresh_token', { path: '/api/auth/refresh' });
  res.status(204).send();
};

export const me = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('username email role createdAt');
    if (!user) return next(createError(404, 'User not found'));
    res.json({ user });
  } catch (err) {
    next(err);
  }
};