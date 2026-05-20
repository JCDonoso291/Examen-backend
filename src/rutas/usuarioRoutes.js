import { Router } from 'express';
import { Usuario } from '../modelos/index.js';

const router = Router();


// GET TODOS
router.get('/', async (req, res) => {

  try {

    const usuarios = await Usuario.findAll();

    res.status(200).json(usuarios);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// GET POR ID
router.get('/:id', async (req, res) => {

  try {

    const usuario = await Usuario.findByPk(req.params.id);

    if (usuario) {

      res.status(200).json(usuario);

    } else {

      res.status(404).json({
        message: 'Usuario no encontrado'
      });

    }

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// POST
router.post('/', async (req, res) => {

  try {

    const nuevoUsuario = await Usuario.create(req.body);

    res.status(201).json(nuevoUsuario);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// PUT
router.put('/:id', async (req, res) => {

  try {

    const usuario = await Usuario.findByPk(req.params.id);

    if (usuario) {

      const usuarioActualizado = await usuario.update(req.body);

      res.status(200).json(usuarioActualizado);

    } else {

      res.status(404).json({
        message: 'Usuario no encontrado'
      });

    }

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// DELETE
router.delete('/:id', async (req, res) => {

  try {

    const resultado = await Usuario.destroy({
      where: {
        id: req.params.id
      }
    });

    if (resultado > 0) {

      res.status(200).json({
        message: 'Usuario eliminado'
      });

    } else {

      res.status(404).json({
        message: 'Usuario no encontrado'
      });

    }

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

export default router;
