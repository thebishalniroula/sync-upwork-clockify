export async function fetchProjects(workspaceId) {
  const url = `https://api.clockify.me/api/v1/workspaces/${workspaceId}/projects`;
  const response = await axios.get(url, { headers });
  return response.data;
}
