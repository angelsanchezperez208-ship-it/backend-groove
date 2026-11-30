// Reglas de negocio puras (sin base de datos ni red) para poder probarlas con Jest.

const CAMPOS_VINILO = ['titulo', 'artista', 'genero', 'anio', 'precio', 'imagen']

// Total del carrito: suma de precioUnitario * cantidad, redondeado a 2 decimales
const calcularTotal = (items = []) => {
    const total = items.reduce((acc, item) => acc + item.precioUnitario * item.cantidad, 0)
    return Math.round(total * 100) / 100
}

// La cantidad debe ser un entero mayor o igual a 1 (acepta "2" y lo convierte a 2)
const validarCantidad = (cantidad) => {
    const numero = Number(cantidad)
    if (cantidad === null || cantidad === '' || !Number.isInteger(numero) || numero < 1) {
        throw new Error('Cantidad no válida')
    }
    return numero
}

// ¿Alcanza el stock para la cantidad pedida (sumando lo que ya hay en el carrito)?
const hayStockSuficiente = (stock, cantidadSolicitada, cantidadEnCarrito = 0) => {
    return cantidadEnCarrito + cantidadSolicitada <= stock
}

// Regresa la lista de campos obligatorios que faltan para registrar un vinilo
const camposFaltantesVinilo = (datos = {}) => {
    return CAMPOS_VINILO.filter((campo) => {
        const valor = datos[campo]
        return valor === undefined || valor === null || valor === ''
    })
}

// Solo los usuarios con rol admin pueden administrar el catálogo
const esAdmin = (usuario) => Boolean(usuario && usuario.rol === 'admin')

module.exports = {
    CAMPOS_VINILO,
    calcularTotal,
    validarCantidad,
    hayStockSuficiente,
    camposFaltantesVinilo,
    esAdmin
}
