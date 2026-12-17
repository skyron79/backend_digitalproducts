import jwt from 'jsonwebtoken';


const authenticate = (req, res, next) => {
    try{
        // if token is present in the request header, verify it
        const token = req.headers.authorization?.split(' ')[1]

        if (!token) {
            return res.status(401).json({ message: 'Access denied. No token provided.' });
        }
        
        let decodedToken = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decodedToken;
        next();
    }catch(err){
        return res.status(401).json({ message: 'please login with a valid account' })
    }

}

export default authenticate;