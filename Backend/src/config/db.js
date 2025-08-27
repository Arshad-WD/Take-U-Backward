import mongoose from 'mongoose';
import logger from './logger';
import env from './env';

mongoose.set('strictQuery', true);

export async function connectDB(){
    const uri = env.mongoUri;
    if(!uri) throw new Error('MONGO_URI missiong');

    let retries = 5;
    while(retries){
        try{
            await mongoose.connect(uri, { autoIndex: !env.isProd });
            logger.info('MongoDB connected');
            break;
        }catch(err){
            retries -=1;
            logger.error({ err }, `Mongo connect failed. Retries left : ${retries}`);
            if(!retries) throw err;
            await new Promise(r => setTimeout(r, 3000));
        }
    }
}