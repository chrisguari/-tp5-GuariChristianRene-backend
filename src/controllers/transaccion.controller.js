const Transaccion = require('../models/transaccion.model');
const transaccionCtrl = {};

transaccionCtrl.createTransaccion = async (req, res) => {

    /* #swagger.tags = ['Transacciones']
        #swagger.summary = 'Dar de alta una Transacción (LOG)'
        #swagger.description = 'Registra un nuevo log de operación en el sistema guardando los idiomas, textos y el email del cliente.'
        #swagger.consumes = ['application/json']
        #swagger.parameters['body'] = {
            in: 'body',
            description: 'Datos de la transacción a registrar.',
            required: true,
            schema: { $ref: '#/definitions/Transaccion' }
        }
        #swagger.responses[200] = {
            description: 'Transacción registrada con éxito.'
        }
        #swagger.responses[400] = {
            description: 'Error en la solicitud o datos inválidos.'
        }
    */
    try {
        await Transaccion.create(req.body);
        res.json({ status: "1", msg: "Transacción creada" });
    } catch (error) {
    console.error(error);

    res.status(400).json({
        status: "0",
        msg: error.message
    });
}
};


transaccionCtrl.obtenerTransacciones = async (req, res) => {

    /* #swagger.tags = ['Transacciones']
        #swagger.summary = 'Recuperar TODAS las Transacciones Registradas'
        #swagger.description = 'Retorna la lista completa con el historial de todos los logs de transacciones cargados.'
        #swagger.responses[200] = {
            description: 'Lista de transacciones recuperada exitosamente.',
            schema: [{ $ref: '#/definitions/Transaccion' }]
        }
        #swagger.responses[400] = {
            description: 'Error al intentar obtener las transacciones.'
        }
    */
    try {
        const transacciones = await Transaccion.findAll();
        res.json(transacciones);
    } catch (error) {
        res.status(400).json({ status: "0", msg: "Error al obtener transacciones" });
    }

};

transaccionCtrl.obtenerPorEmail = async (req, res) => {

    /* #swagger.tags = ['Transacciones']
        #swagger.summary = 'Recuperar histórico de transacciones de un cliente por Email'
        #swagger.description = 'Filtra y devuelve todos los registros asociados al correo electrónico enviado como parámetro en la URL.'
        #swagger.parameters['email'] = {
            description: 'Email del cliente a consultar',
            required: true
        }
        #swagger.responses[200] = {
            description: 'Historial del cliente recuperado correctamente.',
            schema: [{ $ref: '#/definitions/Transaccion' }]
        }
        #swagger.responses[400] = {
            description: 'Error al procesar la búsqueda por email.'
        }
    */
    try {
        const email = req.params.email;
        const transacciones = await Transaccion.findAll({
            where: { emailCliente: email }
        });
        res.json(transacciones);
    } catch (error) {
        res.status(400).json({ status: "0", msg: "Error al obtener transacciones por email" });
    }
};

transaccionCtrl.recuperarTransacciones = async (req, res) => {

    /* #swagger.tags = ['Transacciones']
        #swagger.summary = 'Recuperar transacciones por idiomas de Origen y Destino (PARAMS)'
        #swagger.description = 'Filtra las transacciones registradas que coincidan exactamente con el idioma de origen y destino provistos en la ruta.'
        #swagger.parameters['origen'] = {
            description: 'Código de idioma de origen (Ej: es, en, fr)',
            required: true
        }
        #swagger.parameters['destino'] = {
            description: 'Código de idioma de destino (Ej: es, en, fr)',
            required: true
        }
        #swagger.responses[200] = {
            description: 'Transacciones filtradas obtenidas con éxito.',
            schema: [{ $ref: '#/definitions/Transaccion' }]
        }
        #swagger.responses[400] = {
            description: 'Error al filtrar las transacciones por idiomas.'
        }
    */
    try {
        const {origen, destino} = req.params;
        const transacciones = await Transaccion.findAll({
            where: { idiomaOrigen: origen, idiomaDestino: destino }
        });
        res.json(transacciones);
    } catch (error) {
        res.status(400).json({ status: "0", msg: "Error al recuperar transacciones" });
    }

        
    }





module.exports = transaccionCtrl;