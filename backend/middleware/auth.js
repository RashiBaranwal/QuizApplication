import jwt from 'jsonwebtoken'
import User from '../models/userModel.js';

const JWT_SECRET = 'your_jwt_id';

export default async function authMiddleware(req,res,next){
    const authHeader = req.header.authorization;

    if(!authHeader || !authHeader.starWith('Bearer ')){
        return res.status(401).json({
            success: false,
            message: 'Not authorized, token missing'
        })
    }

    const token = authHeader.split(' ')[1];
//verify
    try {
        const payload = jwt.verify(token,JWT_SECRET);
        const user = await User.findById(payload.id).select('-password');

        if(!user){
            return res.status(401).json({
                success: false,
                message: 'User not found'
            });
        }
        req.user = user;
        next();
    } catch (error) {
        console.error('JWT VERIFICATION FAILED',err);
        return res.status(401).json({
            success: false,
            message: 'Token invalid or expired'
        })
    }
}