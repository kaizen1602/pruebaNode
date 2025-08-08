import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import provedor from './src/modules/provedor.routes.js';

const app = express();

app.use(cors());
app.use(express.json());


app.use('/api', provedor);




let puerto=process.env.DB_APP || 4000

app.listen(puerto,()=>{
    console.log(`Api ejecutandose en el puerto ${puerto}`)
})
