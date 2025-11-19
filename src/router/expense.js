import { Router } from 'express';
import controller from '../controller/expense.controller.js';

const router = Router();

router
    .post('/', controller.create)
    .get('/', controller.findAll)
    .get('/:id', controller.findOne)
    .put('/:id', controller.update)
    .delete('/:id', controller.remove)

export default router;
