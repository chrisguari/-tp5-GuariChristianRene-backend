const Empleado = require('../models/empleado.model');
const empleadoCtrl = {};

empleadoCtrl.createEmpleado = async (req, res) => {

    /* #swagger.tags = ['Empleados']
        #swagger.summary = 'Dar de alta un Empleado (POST)'
        #swagger.description = 'Registra un nuevo empleado en el sistema.'
        #swagger.consumes = ['application/json']
        #swagger.parameters['body'] = {
            in: 'body',
            description: 'Datos del empleado a crear.',
            required: true,
            schema: { $ref: '#/definitions/Empleado' }
        }
        #swagger.responses[200] = {
            description: 'Empleado creado con éxito.'
        }
        #swagger.responses[400] = {
            description: 'Error al procesar la solicitud.'
        }
    */
    try {
        await Empleado.create(req.body);
        res.json({ status: "1", msg: "Empleado creado" });
    } catch (error) {
        res.status(400).json({ status: "0", msg: "Error al crear empleado" });
    }
};

empleadoCtrl.getEmpleados = async (req, res) => {

    /* #swagger.tags = ['Empleados']
        #swagger.summary = 'Obtener todos los Empleados (GET)'
        #swagger.description = 'Retorna la lista completa de todos los empleados registrados.'
        #swagger.responses[200] = {
            description: 'Lista de empleados recuperada con éxito.',
            schema: [{ $ref: '#/definitions/Empleado' }]
        }
        #swagger.responses[500] = {
            description: 'Error interno del servidor.'
        }
    */

    try {

        const empleados = await Empleado.findAll();
        res.json(empleados);

    

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

empleadoCtrl.getEmpleado = async (req, res) => {

    /* #swagger.tags = ['Empleados']
        #swagger.summary = 'Obtener UN Empleado por ID (GET)'
        #swagger.description = 'Busca y retorna un único empleado mediante su identificador primario.'
        #swagger.parameters['id'] = {
            description: 'ID del empleado a buscar',
            required: true
        }
        #swagger.responses[200] = {
            description: 'Empleado encontrado.',
            schema: { $ref: '#/definitions/Empleado' }
        }
        #swagger.responses[500] = {
            description: 'Error al buscar el empleado.'
        }
    */

    try {

        const empleado = await Empleado.findByPk(req.params.id,

        );

        res.json(empleado);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = empleadoCtrl;

