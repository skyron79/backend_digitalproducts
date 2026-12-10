import express from 'express'
import { list, create, remove} from '../../../controllers/api/V1/adminController.js'

const router = express.Router()

/* GET users listing. */
router.get('/', list)
router.post('/', create)
router.delete('/:id', remove)


    

export default router
