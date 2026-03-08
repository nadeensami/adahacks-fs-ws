const API_ENDPOINT = 'http://localhost:3000';

export const getProjects = async () => {
  const response = await fetch(`${API_ENDPOINT}/api/project`);
  const json = await response.json();

  if (response.ok) {
    return json;
  } else {
    throw new Error('Something went wrong!');
  }
};

export const addProject = async (project) => {
  const response = await fetch(`${API_ENDPOINT}/api/project`, {
    method: 'POST',
    body: JSON.stringify(project),
    headers: {
      'Content-Type': 'application/json',
    },
  });
  const json = await response.json();

  if (response.ok) {
    return json;
  } else {
    throw new Error('Something went wrong!');
  }
};

export const deleteProject = async (projectId) => {
  const response = await fetch(`${API_ENDPOINT}/api/project/${projectId}`, {
    method: 'DELETE',
  });
  const json = await response.json();

  if (response.ok) {
    return json;
  } else {
    throw new Error('Something went wrong!');
  }
};
