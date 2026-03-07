import { Project } from '../models/projectModel.js';

export const readProjects = async (req, res) => {
  const projects = await Project.find().exec();

  res.status(200).json(projects);
};

export const createProject = async (req, res) => {
  try {
    const project = await Project.create(req.body);
    res.status(200).json(project);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const deleteProject = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ error: 'No such project' });
  }

  const deletedProject = await Project.findOneAndDelete({ _id: id });

  if (!deletedProject) {
    return res.status(400).json({ error: 'No such project' });
  }

  res.status(200).json(deletedProject);
};
