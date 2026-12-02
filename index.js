import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3000;
// 1. Middlewares (configuración)
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended: true }));
app.use(express.static('public')); //sirve tu index.html y archivos  de la carpeta 

//2. rutas del servidor (API)
app.post('/datos', (req, res) => {
   console.log ('datos recibidos del front-end:', req.body);

   res.status(200).json({
      mensaje:'resquest recibido con exito',
      recibido: req.body
   })
})
// 3 encender el servidor 
app.listen(PORT, () => {
   console.log (`servidor y pagina corrido en http://localhost:${PORT}`);
});






























 