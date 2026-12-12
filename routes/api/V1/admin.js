import express from 'express'
import { list, create, remove, getByUsername} from '../../../controllers/api/V1/adminController.js'

const router = express.Router()

/* GET users listing. */
router.get('/', list)
router.post('/:username', getByUsername)
router.post('/', create)
router.delete('/:username', remove)


    

export default router
