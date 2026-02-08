import express from 'express';
import isLogin from '../middleware/isLogin.js';
import { sendMessage, getMessages } from '../routControlers/messageroutControler.js';

const router = express.Router();

router.post('/send/:id', isLogin, sendMessage);

router.get('/:id', isLogin, getMessages);

export default router;
