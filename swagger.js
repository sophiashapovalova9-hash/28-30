// Подключаем модуль для генерации Swagger-документации
const swaggerJSDoc = require("swagger-jsdoc");
const path = require("path");

// Настройки для генерации спецификации OpenAPI
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Магазин техники API",
      version: "1.0.0",
      description:
        "REST API для управления клиентами, заказами и пунктами выдачи (ПВЗ).",
    },
  },
  servers: [
    {
      url: "http://localhost:3000",
      description: "Локальный сервер (разработка)",
    },
  ],
  components: {
    securitySchemes: {
      basicAuth: {
        type: "http",
        scheme: "basic",
        description:
          "Basic Authentication для доступа к административным эндпоинтам. Используйте учетные данные из конфигурации.",
      },
    },
  },
  apis: ["./docs/*.yaml"],
};

// Генерируем спецификацию Swagger
const specs = swaggerJSDoc(options);

// Экспортируем для использования в server.js
module.exports = specs;