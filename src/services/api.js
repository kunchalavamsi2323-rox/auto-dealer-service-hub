const API = import.meta.env.VITE_API_URL || 'http://localhost:3001';
async function request(path, options={}) {
  const response = await fetch(`${API}/${path}`, {headers:{'Content-Type':'application/json',...options.headers},...options});
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  return response.status === 204 ? null : response.json();
}
export const api = {
  vehicles: () => request('vehicles'), services: () => request('services'), dealers: () => request('dealers'),
  users: () => request('users'), appointments: () => request('appointments'),
  book: data => request('appointments',{method:'POST',body:JSON.stringify(data)})
};
