import express from "express";
import { conectarDB } from "./infraestructure/database/mongoose";
import "../src/infraestructure/database/mongoose"

const app = express();
const puerto = 3000;

app.use(express.json());

app.get('/', (req,res) =>{
    res.send("hola");
})

const iniciarServidor = async () => {
  await conectarDB();

  app.listen(puerto, () => {
    console.log(`Servidor corriendo en puerto ${puerto}`);
  });
};

iniciarServidor();