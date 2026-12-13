import express from 'express'
import {requireAdmin} from '../../../middlewares/requireAdmin.js'
import { list, create, remove, getByUsername, destroySession, getSession} from '../../../controllers/api/V1/adminController.js'

const router = express.Router()

/* GET users listing. */
router.get('/', requireAdmin, list)
router.get('/session',requireAdmin, getSession)
router.post('/logout', destroySession)
router.post('/:username', getByUsername)
router.post('/', requireAdmin, create)
router.delete('/:username', requireAdmin, remove)


export default router
