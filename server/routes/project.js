import { Router } from 'express';
import { readProjects, createProject, deleteProject } from '../controllers/projectController.js';

const router = Router();

// GET all project
router.get('/', readProjects);

// POST a new project
router.post('/', createProject);

// DELETE a project
router.delete('/:id', deleteProject);

export default router;
