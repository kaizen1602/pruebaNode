import {provedor,crear, filtrarProvedor, editarProvedor2,eliminarProvedor2,filtrarProvedor2apellido} from '../modules/provedorController.js';
import express from 'express';

const router = express.Router();

router.get('/provedor', provedor);
router.post('/provedor', crear);
router.put('/provedor/:id', editarProvedor2);
router.get('/provedor/:apellido', filtrarProvedor);
router.delete('/provedor/:id', eliminarProvedor2);
router.get('/provedorf/:apellidoSegundo', filtrarProvedor2apellido);

export default router;