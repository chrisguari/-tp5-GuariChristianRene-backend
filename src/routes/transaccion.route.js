const transaccionCtrl = require('../controllers/transaccion.controller');
const express = require('express');
const router = express.Router();

router.post('/', transaccionCtrl.createTransaccion);
router.get('/', transaccionCtrl.obtenerTransacciones);
router.get('/cliente/:email', transaccionCtrl.obtenerPorEmail);
router.get('/idiomas/:origen/:destino', transaccionCtrl.recuperarTransacciones);


module.exports = router;