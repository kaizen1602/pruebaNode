import {crearProvedor, editarProvedor, eliminar, obtenerProvedor, traerProvedor,provedorApellido2}
 from '../modules/provedorModel.js';

export async function provedor(req, res) {
    try {
        const provedor = await traerProvedor();
        res.status(200).send({
            estado: "datos obtenidos",
            data: provedor
        });
    } catch (error) {
        res.status(500).send({
            estado: "error al obtener los datos",
            error: error.message
        });
    }
}

export async function editarProvedor2(req, res) {
    try {
        const id = req.params.id;
        const dataProvedor = req.body;
        const provedor = await editarProvedor(id, dataProvedor);
        res.status(200).send({
            estado: "Proveedor actualizado",
            data: provedor
        });
    } catch (error) {
        res.status(500).send({
            estado: "Error al actualizar el proveedor",
            error: error.message
        });
    }
}

export async function crear(req, res) {
    try {
        const dataProvedor = req.body;
        const provedor = await crearProvedor(dataProvedor);
        res.status(201).send({
            estado: "Proveedor creado",
            data: provedor
        });
    } catch (error) {
        res.status(500).send({
            estado: "Error al crear el proveedor",
            error: error.message
        });
    }
}

export async function filtrarProvedor(req, res) {
    try {
        const apellido = req.params.apellido;
        const provedor = await obtenerProvedor(apellido);
        if (provedor.length === 0) {
            return res.status(404).send({
                estado: "Proveedor no encontrado"
            });
        }
        res.status(200).send({
            estado: "Proveedor encontrado",
            data: provedor
        });
    } catch (error) {
        res.status(500).send({
            estado: "Error al filtrar el proveedor",
            error: error.message
        });
    }
}

export async function eliminarProvedor2(req, res) {
    try {
        const id = req.params.id;
        const resultado = await eliminar(id);
        res.status(200).send({
            estado: "Proveedor eliminado"
        });
    } catch (error) {
        res.status(500).send({
            estado: "Error al eliminar el proveedor",
            error: error.message
        });
    }
}


export async function filtrarProvedor2apellido(req, res) {
    try {
        const apellido = req.params.apellidoSegundo;
        const provedor = await provedorApellido2(apellido);
        if (provedor.length === 0) {
            return res.status(404).send({
                estado: "Proveedor no encontrado"
            });
        }
        res.status(200).send({
            estado: "Proveedor encontrado",
            data: provedor
        });
    } catch (error) {
        res.status(500).send({
            estado: "Error al filtrar el proveedor",
            error: error.message
        });
    }
}