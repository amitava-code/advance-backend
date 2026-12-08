import { Router } from 'express'
import registeruser from '../controller/auth.controller.js'


const authRouter = Router()

/**
 * POST /api/auth/register
 */

authRouter.post('/register' ,registeruser)


export default authRouter
