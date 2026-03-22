// Импортируем express и создаем роутер
const express = require("express");
const router = express.Router();

// Подключаем контроллер заказов и middleware авторизации
const orderController = require("../controllers/orderController");
const auth = require("../middleware/auth");

// Маршрут для получения статистики требует авторизации
router.get("/", auth, orderController.getStats);

// Экспортируем настроенный роутер
module.exports = router;