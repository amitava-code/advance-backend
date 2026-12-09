import { Router } from 'express'
import {registeruser, getMe} from '../controller/auth.controller.js'


const authRouter = Router()

/**
 * POST /api/auth/register
 */

authRouter.post('/register' , registeruser)


/**
 * GET /api/auth/get-me
 */
authRouter.get('/get-me', getMe)


export default authRouter