const Publicacion = require('../models/publicacion.model');
const publicacionCtrl = {};
const Empleado = require('../models/empleado.model');

publicacionCtrl.createPublicacion = async (req, res) => {

    /* #swagger.tags = ['Publicaciones']
        #swagger.summary = 'Dar de alta una Publicación (POST)'
        #swagger.description = 'Crea una publicación vinculándola a un empleado enviando empleadoId en el cuerpo.'
        #swagger.consumes = ['application/json']
        #swagger.parameters['body'] = {
            in: 'body',
            description: 'Datos de la publicación (incluir empleadoId).',
            required: true,
            schema: { $ref: '#/definitions/Publicacion' }
        }
        #swagger.responses[200] = {
            description: 'Publicación creada exitosamente.'
        }
    */
    try {
        await Publicacion.create(req.body);
        res.json({ status: "1", msg: "Publicacion creada" });
    } catch (error) {
        res.status(400).json({ status: "0", msg: "Error al crear publicacion" });
    }
};

publicacionCtrl.recuperarPublicacion = async (req, res) => {
    /* #swagger.tags = ['Publicaciones']
        #swagger.summary = 'Obtener una Publicación por ID incluyendo información del Empleado'
        #swagger.description = 'Recupera una publicación específica y adjunta los datos seleccionados del empleado autor.'
        #swagger.parameters['id'] = {
            description: 'ID de la publicación',
            required: true
        }
        #swagger.responses[200] = {
            description: 'Publicación obtenida con éxito junto a su empleado.'
        }
    */
    
    try {
        const publicacion = await Publicacion.findByPk(req.params.id, {
            include: [{
                model: Empleado,
                as: 'empleado',
                attributes: ['nombre', 'apellido', 'email']
            }]


        });
        res.json(publicacion);
    } catch (error) {
        res.status(400).json({ status: "0", msg: "Error al obtener publicacion" });
    }
};

publicacionCtrl.eliminarPublicacion = async (req, res) => {

    /* #swagger.tags = ['Publicaciones']
        #swagger.summary = 'Eliminar una publicación (DELETE)'
        #swagger.description = 'Elimina físicamente el registro de la publicación usando su ID de la URL.'
        #swagger.parameters['id'] = {
            description: 'ID de la publicación a eliminar',
            required: true
        }
    */
    try {
        await Publicacion.destroy({ where: { id: req.params.id } });
        res.json({ status: "1", msg: "Publicacion eliminada" });
    } catch (error) {
        res.status(400).json({ status: "0", msg: "Error al eliminar publicacion" });
    }
};

publicacionCtrl.modificarPublicacion = async (req, res) => {

    /* #swagger.tags = ['Publicaciones']
        #swagger.summary = 'Modificar una publicación (PUT)'
        #swagger.description = 'Actualiza los datos de una publicación. Nota: El ID debe venir dentro del objeto JSON del body.'
        #swagger.consumes = ['application/json']
        #swagger.parameters['body'] = {
            in: 'body',
            description: 'Datos modificados de la publicación (debe contener la propiedad id).',
            required: true,
            schema: { $ref: '#/definitions/Publicacion' }
        }
    */
    try {
        await Publicacion.update(req.body, { where: { id: req.body.id } });
        res.json({ status: "1", msg: "Publicacion modificada" });
    }
    catch (error) {
        res.status(400).json({ status: "0", msg: "Error al modificar publicacion" });
    }
};

publicacionCtrl.recuperarAllPublicaciones = async (req, res) => {

    /* #swagger.tags = ['Publicaciones']
        #swagger.summary = 'Búsqueda combinada de Publicaciones por Título y Vigente (PARAMS)'
        #swagger.description = 'Filtra las publicaciones basándose en los parámetros provistos en la ruta.'
        #swagger.parameters['titulo'] = {
            description: 'Frase o título exacto a buscar',
            required: true
        }
        #swagger.parameters['vigente'] = {
            description: 'Estado booleano de la publicación (true/false)',
            required: true
        }
    */
    try {
        const {titulo, vigente} = req.params;
        const publicaciones = await Publicacion.findAll({
            where: { titulo: titulo, vigente: vigente }
        });
        res.json(publicaciones);
    } catch (error) {
        res.status(400).json({ status: "0", msg: "Error al recuperar publicaciones" });
    }
    
    }


module.exports = publicacionCtrl;



