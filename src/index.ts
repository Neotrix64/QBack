import express from "express";
import dotenv from "dotenv";

dotenv.config();
import { conectarDB } from "./infraestructure/database/mongoose";
import "../src/infraestructure/database/mongoose"
import router from "./interfaces/routes/Routes";
import path from "path";

const app = express();
const puerto = 3000;

app.use(express.json());

app.get('/', (req,res) =>{
    res.send("hola");
})

app.use('/docs', express.static(path.join(__dirname, '../docs')));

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


app.use('/api', router)

const iniciarServidor = async () => {
  await conectarDB();

  app.listen(puerto, () => {
    console.log(`Servidor corriendo en puerto ${puerto}`);
  });
};

iniciarServidor();