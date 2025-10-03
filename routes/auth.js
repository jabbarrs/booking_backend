import express from "express";
import { login, register } from "../controllers/auth.js";

const router = express.Router();

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Yeni istifadəçi qeydiyyatdan keçməsi
 *     description: Yeni istifadəçi qeydiyyatını həyata keçirir.
 *     responses:
 *       201:
 *         description: İstifadəçi uğurla qeydiyyatdan keçdi
 */
router.post("/register", register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: İstifadəçi daxilolma
 *     description: İstifadəçi daxil olma əməliyyatı edir.
 *     responses:
 *       200:
 *         description: İstifadəçi uğurla daxil oldu
 */
router.post("/login", login);

export default router;
