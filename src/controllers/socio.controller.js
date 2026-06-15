const Socio = require('../models/socio.model');
const socioCtrl = {};

socioCtrl.createSocio = async (req, res) => {

     /* #swagger.tags = ['Socios']
        #swagger.summary = 'Dar de alta un Socio'
        #swagger.parameters['body'] = {
            in: 'body',
            description: 'Datos del socio a registrar.',
            required: true,
            schema: { $ref: '#/definitions/Socio' }
        }
    */
    try {
        await Socio.create(req.body);
        res.json({ status: "1", msg: "Socio creado" });
    } catch (error) {
        res.status(400).json({ status: "0", msg: "Error al crear socio" });
    }
};

socioCtrl.obtenerSocios = async (req, res) => { 

    /* #swagger.tags = ['Socios']
        #swagger.summary = 'Recuperar TODOS los Socios'
        #swagger.description = 'Retorna una lista completa de todos los socios registrados en el sistema.'
        #swagger.responses[200] = {
            description: 'Lista de socios obtenida con éxito.',
            schema: { $ref: '#/definitions/Socio' }
        }
    */ 
    try {
        const socios = await Socio.findAll();
        res.json(socios);
    } catch (error) {
        res.status(400).json({ status: "0", msg: "Error al obtener socios" });
    }
};
socioCtrl.obtenerActivos = async (req, res) => {

    /* #swagger.tags = ['Socios']
        #swagger.summary = 'Recuperar los socios ACTIVOS'
        #swagger.description = 'Filtra y retorna únicamente los socios cuyo estado sea activo.'
        #swagger.responses[200] = {
            description: 'Lista de socios activos obtenida con éxito.',
            schema: { $ref: '#/definitions/Socio' }
        }
    */ 
    try {
        
        const sociosActivos = await Socio.findAll({ where: { activo: true } });
        res.json(sociosActivos);
    } catch (error) {
        res.status(400).json({ status: "0", msg: "Error al obtener socios activos" });
    }
};

socioCtrl.eliminarSocio = async (req, res) => {
    /* #swagger.tags = ['Socios']
        #swagger.summary = 'Eliminar un Socio'
        #swagger.description = 'Elimina un socio específico del sistema.'
        #swagger.parameters[':id'] = {
            in: 'path',
            description: 'ID del socio a eliminar.',
            required: true,
            type: 'string'
        }
        #swagger.responses[200] = {
            description: 'Socio eliminado con éxito.',
            schema: { $ref: '#/definitions/Socio' }
        }
    */ 
    try {
        await Socio.destroy({ where: { id: req.params.id } });
        res.json({ status: "1", msg: "Socio eliminado" });
    } catch (error) {
        res.status(400).json({ status: "0", msg: "Error al eliminar socio" });
    }
};

socioCtrl.modificarSocio = async (req, res) => {

    /* #swagger.tags = ['Socios']
        #swagger.summary = 'Eliminar un Socio'
        #swagger.description = 'Elimina de manera permanente un socio basándose en el ID provisto en la URL.'
        #swagger.responses[200] = {
            description: 'Socio eliminado correctamente.'
        }
    */
    try {
        await Socio.update(req.body, {where: {id: req.body.id}});
        res.json({ status: "1", msg: "Socio modificado" });
    } catch (error) {
        res.status(400).json({ status: "0", msg: "Error al modificar socio" });
    }
};

module.exports = socioCtrl;





// Controlador para obtener todos los socios