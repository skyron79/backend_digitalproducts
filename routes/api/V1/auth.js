import express from 'express'
import authenticate from '../../../middlewares/authenticate.js'
import {login, logout} from '../../../controllers/api/V1/authController.js'

const router = express.Router()

router.post('/login', login)
router.post('/logout',authenticate, logout)


export default router
