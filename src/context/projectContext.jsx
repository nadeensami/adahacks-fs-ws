import { createContext, useReducer } from 'react';

export const ProjectsContext = createContext();

export const projectReducer = (state, action) => {
  switch (action.type) {
    case 'create':
      return {
        projects: [...state.projects, action.payload],
      };
    case 'read':
      return {
        projects: action.payload,
      };
    case 'delete':
      return {
        projects: state.projects.filter((w) => w._id !== action.payload._id),
      };
    default:
      return state;
  }
};

export const ProjectsContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(projectReducer, {
    projects: null,
  });

  return (
    <ProjectsContext.Provider value={{ ...state, dispatch }}>{children}</ProjectsContext.Provider>
  );
};
