const socioCtrl = require('../../src/controllers/socio.controller');
const express = require('express');
const router = express.Router();

router.get('/', socioCtrl.obtenerSocios);
router.post('/', socioCtrl.createSocio);
router.get('/', socioCtrl.obtenerActivos);
router.delete('/:id', socioCtrl.eliminarSocio);
router.put('/', socioCtrl.modificarSocio);




module.exports = router;