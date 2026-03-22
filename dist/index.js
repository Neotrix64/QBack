"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const mongoose_1 = require("./infraestructure/database/mongoose");
require("../src/infraestructure/database/mongoose");
const Routes_1 = __importDefault(require("./interfaces/routes/Routes"));
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
const puerto = 3000;
app.use(express_1.default.json());
app.get('/', (req, res) => {
    res.send("hola");
});
app.use('/docs', express_1.default.static(path_1.default.join(__dirname, '../docs')));
app.get('/docs', (req, res) => {
    res.send(`
    <!DOCTYPE html>
<html>
  <head>
    <title>API Documentation</title>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
      body {
        margin: 0;
        padding: 0;
      }
    </style>
  </head>
  <body>
    <redoc spec-url="/docs/Qback_Doc.yaml"></redoc>
    <script src="https://cdn.redoc.ly/redoc/latest/bundles/redoc.standalone.js"></script>
  </body>
</html>
  `);
});
app.use('/api', Routes_1.default);
const iniciarServidor = async () => {
    await (0, mongoose_1.conectarDB)();
    app.listen(puerto, () => {
        console.log(`Servidor corriendo en puerto ${puerto}`);
    });
};
iniciarServidor();
