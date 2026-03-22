// Импортируем express и создаем роутер
const express = require("express");
const router = express.Router();

// Подключаем контроллер клиентов и middleware авторизации
const customerController = require("../controllers/customerController");
const auth = require("../middleware/auth");
// Импортируем валидаторы для клиентов
const { createCustomer, updateCustomer } = require("../validators/customer");

// GET запрос для списка всех клиентов
router.get("/", customerController.getAllCustomers);
// GET запрос для получения клиента по ID
router.get("/:id", customerController.getCustomerById);

// POST запрос для создания клиента с авторизацией
router.post("/", auth, ...createCustomer, customerController.createCustomer);

// PUT запрос для обновления клиента с авторизацией
router.put("/:id", auth, ...updateCustomer, customerController.updateCustomer);

// DELETE запрос для удаления клиента с авторизацией
router.delete(
  "/:id",
  auth,
  customerController.deleteCustomer
);

// Экспортируем роутер
module.exports = router;