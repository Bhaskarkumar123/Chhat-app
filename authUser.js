import express from 'express';
const router = express.Router();
import { userRegister, userLogin, userLogOut } from '../routControlers/userroutControlers.js';

router.post('/register', userRegister);

router.post('/login',userLogin);

router.post('/logout',userLogOut);

export default router;
