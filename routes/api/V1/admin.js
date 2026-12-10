import express from 'express'
import { list as adminList } from '../../../controllers/api/V1/adminController.js'

const router = express.Router()

/* GET users listing. */
router.get('/', adminList)

export default router
