// Импортируем express и создаем роутер
const express = require("express");
const router = express.Router();

// Подключаем контроллер и middleware авторизации
const orderController = require("../controllers/orderController");
const auth = require("../middleware/auth");

// Импортируем валидаторы для заказов
const {
  createOrder,
  updateOrder,
  getAllOrdersQuery,
} = require("../validators/order");

// GET запрос для списка заказов с валидацией query параметров
router.get("/", ...getAllOrdersQuery, orderController.getAllOrders);
// GET запрос для получения заказа по ID
router.get("/:id", orderController.getOrderById);

// POST запрос для создания заказа с авторизацией и валидацией
router.post("/", auth, ...createOrder, orderController.createOrder);

// PUT запрос для обновления заказа с авторизацией
router.put("/:id", auth, ...updateOrder, orderController.updateOrder);

// DELETE запрос для удаления заказа с авторизацией
router.delete("/:id", auth, orderController.deleteOrder);

// Экспортируем роутер
module.exports = router;