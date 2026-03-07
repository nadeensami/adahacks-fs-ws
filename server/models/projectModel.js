import { Schema, model } from 'mongoose';

export const projectSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  imgSrc: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  demoLink: {
    type: String,
  },
});

// The first argument you pass to the model is the singular form of your collection name.
// Mongoose automatically changes this to the plural form, transforms it to lowercase, and uses that for the database collection name.
export const Project = model('Project', projectSchema);
