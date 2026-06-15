const publicacionCtrl = require('../controllers/publicacion.controller');
const express = require('express');
const router = express.Router();

router.post('/', publicacionCtrl.createPublicacion);
router.get('/:id', publicacionCtrl.recuperarPublicacion);
router.delete('/:id', publicacionCtrl.eliminarPublicacion);
router.put('/:id', publicacionCtrl.modificarPublicacion);
router.get('/filtro/:titulo/:vigente', publicacionCtrl.recuperarAllPublicaciones);



module.exports = router;