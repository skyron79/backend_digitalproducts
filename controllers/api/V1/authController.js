import bcrypt from 'bcrypt'
import adminUser from '../../../model/api/V1/adminModel.js'
import jwt from 'jsonwebtoken'

export const login = async (req, res, next) => {

    try{
        let name = req.body.username
        let password = req.body.password

        let admin = await adminUser.findOne({username: name})

        if(!admin){
            return res.status(401).json({
                status: 'error',
                message: 'Invalid username'
            })
        }

        const passwordMatch = await bcrypt.compare(password, admin.password)

        if(!passwordMatch){
            return res.status(401).json({
                status: 'error',
                message: 'Invalid password'
            })
        }

        // Create a JWT token
        const token = jwt.sign({ adminId: admin._id, username: admin.username, rememberMe: admin.rememberMe },process.env.JWT_SECRET , { expiresIn: '1h' })


        return res.status(200).json({
            status: 'success',
            message: 'Login successful',
            token: token
        })

    }catch (error) {
        next(error)
    }
}

export const logout = async (req, res, next) => {
    try {
        //check which user is logged in from the token
        const currentAdmin = req.user; // Assuming the current admin is attached to the request object by the authentication middleware

        console.log(currentAdmin)
        
        
    } catch (error) {
        next(error)
    }
}
