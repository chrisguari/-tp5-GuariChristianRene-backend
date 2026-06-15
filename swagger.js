const swaggerAutogen = require('swagger-autogen')(); 

const doc = {
  info: {
    title: 'API REST - Trabajo Práctico backend',
    description: 'Documentación interactiva de los puntos 1, 2 y 3 utilizando Swagger.'
  },
  host: 'localhost:3000', // Dirección de tu servidor 
  basePath: "/",
  schemes: ['http', 'https'], // Protocolos soportados
  tags: [ // Grupos de endpoints 
    { name: 'Socios', description: 'Operaciones para el punto 1 (Socios)' },
    { name: 'Transacciones', description: 'Operaciones para el punto 2 (Log de transacciones)' },
    { name: 'Empleados', description: 'Operaciones para el punto 3 (Relación Empleados y Publicaciones)' }

  ],
  definitions: { // Estructuras de datos de tu proyecto
    Socio: {
      nombre: 'Carlos',
      apellido: 'Tevez',
      foto: 'foto',
      dni: '35123456',
      numeroSocio: 1045,
      activo: true
    },
    Transaccion: {
      idiomaOrigen: 'es',
      textoOrigen: '150', // Representando cantidad numérica según requerimiento
      idiomaDestino: 'en',
      textoDestino: '145',
      emailCliente: 'cliente@correo.com'
    },
    Empleado: {
      apellido: 'Gómez',
      nombre: 'Ana',
      dni: '28999111',
      email: 'ana.gomez@empresa.com'
    },
    Publicacion: {
      titulo: 'Comunicado Interno',
      contenido: 'Texto detallado de la publicación...',
      imagenAsociada: 'data:image/png;base64,iVBORw0KGgo...',
      fechaPublicacion: '15-06-2026',
      empleadoId: 1, // ID del empleado autor de la publicación
      vigente: true
    }
  }
};

const outputFile = './swagger_output.json'; // Archivo generado automáticamente [cite: 215]
const endpointsFiles = ['./index.js']; // Archivo principal donde arranca tu app [cite: 216]

swaggerAutogen(outputFile, endpointsFiles, doc).then(() => {
  console.log('Documentación generada con éxito.'); // [cite: 217]
});