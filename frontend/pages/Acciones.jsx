import { useEffect, useState } from "react";
import API from "../services/api";

function Acciones() {
  const [acciones, setAcciones] = useState([]);
  const [form, setForm] = useState({
    NOMBRE_ABREVIADO: "",
    NOMBRE_ACCION: "",
    CODIGO_A_E: ""
  });

  const getData = async () => {
    const res = await API.get("/acciones");
    setAcciones(res.data);
  };

  useEffect(() => {
    getData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/acciones", form);
    getData();
  };

  return (
    <div style={{ padding: "20px", width: "100%" }}>
      <h1>Gestión de Acciones</h1>

      <form onSubmit={handleSubmit}>
        <input placeholder="Abreviado"
          onChange={e => setForm({...form, NOMBRE_ABREVIADO: e.target.value})} />

        <input placeholder="Nombre"
          onChange={e => setForm({...form, NOMBRE_ACCION: e.target.value})} />

        <input placeholder="Código"
          onChange={e => setForm({...form, CODIGO_A_E: e.target.value})} />

        <button type="submit">Guardar</button>
      </form>

      <table border="1" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
          </tr>
        </thead>
        <tbody>
          {acciones.map(a => (
            <tr key={a.ID_ACCION}>
              <td>{a.ID_ACCION}</td>
              <td>{a.NOMBRE_ACCION}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Acciones;