import dotenv from 'dotenv-safe';

dotenv.config({
    allowEmptyValues:false,
    example: '.env.example'
});

const env = {
    nodeEnv: process.env.NODE_ENV,
    isProd: process.env.NODE_ENV === 'production',
    port: parseInt(process.env.PORT || '5000',10),
    baseUrl: process.env.BASE_URL,
    mongoUri: process.env.MONGO_URL,
    corsOrigin: process.env.CORS_ORIGIN,
    jwt: {
        accessSecret: process.env.JWT_ACCESS_SECRET,
        accessTtl: process.env.JWT_ACCESS_TTL || '15m',
        refreshSecret: process.env.JWT_REFRESH_SECRET,
        refreshTtl: process.env.JWT_REFRESH_TTL || '30d'
    }
};

export default env;