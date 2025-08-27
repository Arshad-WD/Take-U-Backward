import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        username: { type: String, require: true, unique: true, index: true },
        email: { type: String, require: true, unique: true, lowercase: true, index:true },
        passwordHash: { type: String, require: true },
        role: { type: String, enum: ['user','admin'], default: 'user'},
        emailVerified: { type: Boolean, default: false },
        tokenVersion: { type: Number, default: 0 } //bump to invalidate refresh tokens
    },
    {timestamps: true }
);

export default mongoose.model('User', userSchema);