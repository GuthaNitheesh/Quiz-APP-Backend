const jwt = require("jsonwebtoken");
const userdata = require("../db/users");



const authVerify=(req,res,next)=>{
    const token=req.headers.authorization;
    try{
        const decodedToken=jwt.verify(token,process.env.SECRET_KEY);
        req.user={userId:decodedToken.id}
        return next();
    }catch(err){
        console.error("error from server token")
    }
}



module.exports=authVerify;