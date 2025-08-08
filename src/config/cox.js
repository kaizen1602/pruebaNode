import dbcon from 'mysql2/promise';

const  conexion = await dbcon.createConnection({
    host: process.env.HOST,
    user: process.env.DB_USER,
    database: process.env.DB_DATABASE || 'ventas',
    password: process.env.DB_PASSWORD
})


export default conexion;