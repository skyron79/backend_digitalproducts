import express from 'express'
import authenticate from '../../../middlewares/authenticate.js'
import { list ,userlist, create, remove, update } from '../../../controllers/api/V1/messagesController.js'


const router = express.Router()

/* GET home page. */
router.get('/', userlist)
router.get('/admin', authenticate, list)
router.post('/', create)
router.delete('/:id', authenticate, remove)
router.put('/:id', authenticate, update)


 
export default router
