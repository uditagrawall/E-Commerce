// import jwt from 'jsonwebtoken'

// const authUser = async (req, res, next) => {

//     const {token} = req.headers;

//     if(!token) {
//         return res.json({success:false, message: "Not Authorized Login Again"})
//     }
//     try {
//         const token_decode = jwt.verify(token, process.env.JWT_SECRET)
//         req.body.userId = token_decode.id
//         next()

//     } catch (error) {
//         console.log(error);
//         res.json({success:false, message: error.message})
//     }
// }

// export default authUser;

import jwt from 'jsonwebtoken'

const authUser = async (req, res, next) => {
    try {
        const token = req.headers.token || req.headers.authorization;

        if (!token) {
            return res.status(401).json({ success: false, message: "Not Authorized. Login again." });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // ✅ Instead of modifying req.body, attach userId to req.userId
        req.userId = decoded.id;

        next();
    } catch (error) {
        console.error("Auth Error:", error);
        return res.status(401).json({ success: false, message: "Invalid Token" });
    }
}

export default authUser;
