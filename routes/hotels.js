import express from "express";
import {
  countByCity,
  countByType,
  createHotel,
  deleteHotel,
  bulkHotel,
  getHotel,
  getHotelRooms,
  getHotels,
  updateHotel,
  getCities,
  getHotelsByType,
} from "../controllers/hotel.js";
import { verifyAdmin } from "../utils/verifyToken.js";

const router = express.Router();

/**
 * @swagger
 * /hotels:
 *   post:
 *     summary: Yeni otel yaradılması
 *     description: Yeni otel əlavə edir.
 *     responses:
 *       201:
 *         description: Uğurla otel yaradıldı
 */
router.post("/", verifyAdmin, createHotel);

/**
 * @swagger
 * /hotels/bulk:
 *   post:
 *     summary: Toplu otel yaradılması
 *     description: Birdən çox otel əlavə edir.
 *     responses:
 *       201:
 *         description: Uğurla otellər yaradıldı
 */
router.post("/bulk", bulkHotel);

/**
 * @swagger
 * /hotels/{id}:
 *   put:
 *     summary: Otel məlumatlarını yeniləyir
 *     description: Verilən ID-ə əsasən otel məlumatlarını yeniləyir.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Otelin ID-si
 *     responses:
 *       200:
 *         description: Uğurla otel məlumatları yeniləndi
 */
router.put("/:id", verifyAdmin, updateHotel);

/**
 * @swagger
 * /hotels/{id}:
 *   delete:
 *     summary: Otel silinir
 *     description: Verilən ID-ə əsasən otel silinir.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Otelin ID-si
 *     responses:
 *       200:
 *         description: Otel uğurla silindi
 */
router.delete("/:id", verifyAdmin, deleteHotel);

/**
 * @swagger
 * /hotels/find/{id}:
 *   get:
 *     summary: Otel tapılır
 *     description: Verilən ID-ə əsasən otel məlumatları alınır.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Otelin ID-si
 *     responses:
 *       200:
 *         description: Otel məlumatları alındı
 */
router.get("/find/:id", getHotel);

/**
 * @swagger
 * /hotels:
 *   get:
 *     summary: Bütün otelləri əldə et
 *     description: Bütün otellərin siyahısını əldə edir.
 *     responses:
 *       200:
 *         description: Otellərin siyahısı
 */
router.get("/", getHotels);

/**
 * @swagger
 * /hotels/countByCity:
 *   get:
 *     summary: Şəhərə görə otellərin sayını əldə et
 *     description: Şəhər üzrə otellərin sayını göstərir.
 *     responses:
 *       200:
 *         description: Şəhərə görə otellərin sayı
 */
router.get("/countByCity", countByCity);

/**
 * @swagger
 * /hotels/countByType:
 *   get:
 *     summary: Növə görə otellərin sayını əldə et
 *     description: Otellərin növünə görə sayını göstərir.
 *     responses:
 *       200:
 *         description: Növə görə otellərin sayı
 */
router.get("/countByType", countByType);

/**
 * @swagger
 * /hotels/room/{id}:
 *   get:
 *     summary: Otel otaqlarını əldə et
 *     description: Verilən ID-ə əsasən otelin otaqlarını göstərir.
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Otelin ID-si
 *     responses:
 *       200:
 *         description: Otaqlar alındı
 */
router.get("/room/:id", getHotelRooms);

/**
 * @swagger
 * /hotels/cities:
 *   get:
 *     summary: Bütün unikal şəhərləri al
 *     description: DB-dəki bütün otellərdən unikal şəhərlərin siyahısını qaytarır.
 *     responses:
 *       200:
 *         description: Şəhərlərin siyahısı
 */
router.get("/cities", getCities);

/**
 * @swagger
 * /hotels/type/{type}:
 *   get:
 *     summary: Növə görə otelləri al
 *     description: Verilən növə uyğun bütün otelləri qaytarır.
 *     parameters:
 *       - in: path
 *         name: type
 *         required: true
 *         schema:
 *           type: string
 *         description: Otelin növü (hotel, apartment, resort və s.)
 *     responses:
 *       200:
 *         description: Növə görə otellərin siyahısı
 */
router.get("/type/:type", getHotelsByType);

export default router;
