import axios from "axios";

const API_URL = "http://localhost:8080/api/tareas";

class TareaService {
  listar() {
    return axios.get(API_URL);
  }
  crear(tarea) {
    return axios.post(API_URL, tarea);
  }
  obtener(id) {
    return axios.get(`${API_URL}/${id}`);
  }
  actualizar(id, tarea) {
    return axios.put(`${API_URL}/${id}`, tarea);
  }
  eliminar(id) {
    return axios.delete(`${API_URL}/${id}`);
  }
}

const tareaServiceInstance = new TareaService();
export default tareaServiceInstance;