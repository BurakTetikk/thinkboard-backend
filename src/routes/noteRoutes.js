import express from 'express';
import {createNote, deleteNote, getAll, getNoteById, updateNote} from "../controllers/noteController.js";

const router = express.Router();

router.get('/', getAll);
router.get('/:id', getNoteById);
router.post('/', createNote)
router.put('/:id', updateNote)
router.delete('/:id', deleteNote)
export default router;
