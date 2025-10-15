import express from "express";
import { conectarDB } from "./infraestructure/database/mongoose";
import "../src/infraestructure/database/mongoose"
import router from "./interfaces/routes/UserRoutes"

const app = express();
const puerto = 3000;

app.use(express.json());



app.get('/', (req,res) =>{
    res.send("hola");
})

app.use('/api', router)

const iniciarServidor = async () => {
  await conectarDB();

  app.listen(puerto, () => {
    console.log(`Servidor corriendo en puerto ${puerto}`);
  });
};

iniciarServidor();