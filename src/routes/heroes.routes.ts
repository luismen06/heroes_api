import {Router} from 'express';
import {getHeroes, getHeroById, createHero, deleteHeroById, updateHeroById, searchHero} from '../controllers/heroesControllers';

const router = Router();
//rutas especificas
router.get('/', getHeroes)
router.post('/', createHero);
router.get('/buscar', searchHero);

//las rutas especificas vienen antes que las dinamicas para evitar bugs

//rutas dinamicas
router.get('/:id', getHeroById);
router.delete('/:id', deleteHeroById);
router.put('/:id', updateHeroById);

export default router;
