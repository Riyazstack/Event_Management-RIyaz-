const jwt = require('jsonwebtoken');
const Users = require('../models/User');

const auth = async(req,res,next)=>{
    try {
        const header = req.header.authorization|| ''
        const token  = header.startsWith('Bearer') ? header.slice(7):null;
        if(!token) return res.status(401).json({success: false, message : " User not foung"})
        const pload = jwt.verify(token,process.env.JWTSCRETKEY)
    const user = await Users.findById(pload.id).select('password')
    if(!user)return res.status(401).json({success: false, message : " User not foung"})
        req.user = user
       next()
    } catch (error) {
        return res.status(401).json({success:false , message :"Invlaid token"})
    }
}

module.exports= {auth}