import express from "express";
import {
  createRoom,
  deleteRoom,
  getRoom,
  getRooms,
  updateRoom,
  updateRoomAvailability,
  reserveRooms,
  getHotelRooms,
} from "../controllers/room.js";
import { verifyAdmin, verifyToken } from "../utils/verifyToken.js";

const router = express.Router();

/**
 * @swagger
 * /rooms/{hotelid}:
 *   post:
 *     summary: Yeni otaq yaradılması
 *     description: Verilən otel ID-ə əsasən yeni otaq yaradılır.
 *     responses:
 *       201:
 *         description: Uğurla otaq yaradıldı
 */
router.post("/:hotelid", verifyAdmin, createRoom);

/**
 * @swagger
 * /rooms/availability/{id}:
 *   put:
 *     summary: Otaq mövcudluğunun yenilənməsi
 *     description: Otağın mövcudluğunu yeniləyir.
 *     responses:
 *       200:
 *         description: Otaq mövcudluğu uğurla yeniləndi
 */
router.put("/availability/:id", updateRoomAvailability);

/**
 * @swagger
 * /rooms/{id}:
 *   put:
 *     summary: Otaq məlumatlarını yeniləyir
 *     description: Verilən ID-ə əsasən otağın məlumatlarını yeniləyir.
 *     responses:
 *       200:
 *         description: Otaq məlumatları yeniləndi
 */
router.put("/:id", verifyAdmin, updateRoom);

/**
 * @swagger
 * /rooms/{id}/{hotelid}:
 *   delete:
 *     summary: Otaq silinir
 *     description: Verilən ID-ə əsasən otağı silir.
 *     responses:
 *       200:
 *         description: Otaq silindi
 */
router.delete("/:id/:hotelid", verifyAdmin, deleteRoom);

/**
 * @swagger
 * /rooms/{id}:
 *   get:
 *     summary: Otaq məlumatları alınır
 *     description: Verilən ID-ə əsasən otaq məlumatları alınır.
 *     responses:
 *       200:
 *         description: Otaq məlumatları alındı
 */
router.get("/:id", getRoom);

/**
 * @swagger
 * /rooms:
 *   get:
 *     summary: Bütün otaqları əldə et
 *     description: Bütün otaqların siyahısını alır.
 *     responses:
 *       200:
 *         description: Otaqların siyahısı
 */
router.get("/", getRooms);

/**
 * @swagger
 * /rooms/hotel/{hotelId}:
 *   get:
 *     summary: Bir otelin bütün otaqlarını gətir
 *     description: Verilən hotel ID-ə əsasən həmin hotelə aid bütün otaqları qaytarır.
 *     parameters:
 *       - in: path
 *         name: hotelId
 *         required: true
 *         schema:
 *           type: string
 *         description: Otelin ID-si
 *     responses:
 *       200:
 *         description: Otelin otaqları uğurla alındı
 */
router.get("/hotel/:hotelId", getHotelRooms);

/**
 * @swagger
 * /rooms/reserve:
 *   put:
 *     summary: Birdən çox otaq nömrəsini rezerv et
 *     description: Seçilmiş otaq nömrələrini və tarixləri göndərərək rezervasiya edir.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               roomNumberIds:
 *                 type: array
 *                 items:
 *                   type: string
 *               dates:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: date
 *     responses:
 *       200:
 *         description: Otaqlar uğurla rezerv edildi
 */
router.put("/reserve", verifyToken, reserveRooms);

export default router;
