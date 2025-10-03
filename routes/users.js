import express from "express";
import {
  updateUser,
  deleteUser,
  getUser,
  getUsers,
} from "../controllers/user.js";
import { verifyAdmin, verifyToken, verifyUser } from "../utils/verifyToken.js";

const router = express.Router();

/**
 * @swagger
 * /users/{id}:
 *   put:
 *     summary: İstifadəçi məlumatlarını yeniləyir
 *     description: Verilən ID-ə əsasən istifadəçi məlumatlarını yeniləyir.
 *     responses:
 *       200:
 *         description: İstifadəçi məlumatları yeniləndi
 */
router.put("/:id", verifyUser, updateUser);

/**
 * @swagger
 * /users/{id}:
 *   delete:
 *     summary: İstifadəçi silinir
 *     description: Verilən ID-ə əsasən istifadəçini silir.
 *     responses:
 *       200:
 *         description: İstifadəçi silindi
 */
router.delete("/:id", verifyUser, deleteUser);

/**
 * @swagger
 * /users/{id}:
 *   get:
 *     summary: İstifadəçi məlumatlarını əldə et
 *     description: Verilən ID-ə əsasən istifadəçi məlumatlarını alır.
 *     responses:
 *       200:
 *         description: İstifadəçi məlumatları alındı
 */
router.get("/:id", verifyUser, getUser);

/**
 * @swagger
 * /users:
 *   get:
 *     summary: Bütün istifadəçiləri əldə et
 *     description: Bütün istifadəçilərin siyahısını alır.
 *     responses:
 *       200:
 *         description: İstifadəçilərin siyahısı
 */
router.get("/", verifyAdmin, getUsers);

export default router;
