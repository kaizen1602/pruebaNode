import dbcon from '../config/cox.js';

export async function crearProvedor(dataProvedor){
    const [rows]= await dbcon.query('insert into provedor set ?',[dataProvedor]);
    return rows;
}


export async function editarProvedor(codigo, dataProvedor){
   await dbcon.query('UPDATE provedor SET ? WHERE codigo = ?', [dataProvedor, codigo]);
}


export async function eliminarProvedor(id){
    const [rows]= await dbcon.query('delete from provedor where codigo = ?',[id]);
    return rows;
}

export async function obtenerProvedor(apellido){
    const [rows]= await dbcon.query('select * from provedor where apellido = ?',[apellido]);
    return rows;
}

export async function provedorApellido2(apellidoSegundo){
    const [rows]= await dbcon.query('select * from provedor where apellidoSegundo = ?',[apellidoSegundo]);
    return rows;
}

export async function traerProvedor() {
    const [rows] = await dbcon.query('select * from provedor');
    return rows;
}

export async function eliminar(id) {
    const [rows] = await dbcon.query('delete from provedor where codigo = ?', [id]);
    return rows;
    
}