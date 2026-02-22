const mongoose = require('mongoose');

// 1. CONEXIÓN A LA BASE DE DATOS
const url = 'mongodb://127.0.0.1:27017/TiendaTecnologia';

mongoose.connect(url)
  .then(() => console.log('✅ Conectado a MongoDB con éxito'))
  .catch((err) => console.error('❌ Error de conexión:', err));


const productoSchema = new mongoose.Schema({
    nombre: String,
    precio: Number,
    stock: Number,
    categoria: String
}, { versionKey: false });

const Producto = mongoose.model('productos', productoSchema);

// --- CRUD ---

async function ejecutarCRUD() {
    try {
        //A. CREATE (Crear un nuevo producto)
        const nuevoProd = new Producto({ nombre: "Audífonos Pro", precio: 55, stock: 10, categoria: "Audio" });
        await nuevoProd.save();
        console.log('1. Producto Creado:', nuevoProd.nombre);

        //B. READ (Leer/Consultar todos los productos)
        const lista = await Producto.find();
        console.log('2. Lista de productos cargada.');

        //C. UPDATE (Actualizar el precio de la Laptop Oficina)
        await Producto.updateOne({ nombre: "Laptop Oficina" }, { precio: 900 });
        console.log('3. Producto actualizado (Precio de Laptop subió a 900).');

        //D. DELETE (Borrar el "Mouse Gamer")
        await Producto.deleteOne({ nombre: "Mouse Gamer" });
        console.log('4. Producto eliminado (Mouse Gamer).');

        // E. CONSULTA SENCILLA 
        // Buscamos productos que cuesten más de 100 dólares
        const caros = await Producto.find({ precio: { $gt: 100 } });
        console.log('5. Consulta: Productos mayores a $100:', caros);

        console.log('--- Proceso Finalizado con éxito ---');
    } catch (error) {
        console.log('Hubo un error:', error);
    }
}

ejecutarCRUD();
