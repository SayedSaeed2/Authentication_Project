import express from 'express'
import { registerUser, loginUser, getUser } from '../controllers/auth.controller';
import { verifyToken } from '../middleware/auth.middleware';
import { checkRole } from '../middleware/role.middleware';

const router = express.Router();

// POST /api/auth/register
router.post('/register', registerUser);

// POST /api/auth/login
router.post('/login', loginUser);

router.get('/protected', verifyToken, (req, res) => {
    res.json({message: "Protected route "});
})


router.get('/admin', verifyToken,checkRole(['admin']), (req, res) => {
    res.json({message: "Admin route user"});
})

router.get('/me', verifyToken, getUser, (req, res) => {
    res.json({message: "GET ME"});
})

router.get('/hellow', verifyToken, getUser, (req, res) => {
    res.json({message: "Hello "});
})



// POST /api/auth/register
// router.post('/register', registerUser);

export default router;