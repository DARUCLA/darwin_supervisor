import { useEffect, useState } from "react";
import API from "../services/api";

function AccionesEspecificas() {
  const [data, setData] = useState([]);
  const [acciones, setAcciones] = useState([]);
  const [form, setForm] = useState({
    ID_ACCION: "",
    NOMBRE_ACCION_ESPECIFICA: ""
  });

  const getData = async () => {
    const res = await API.get("/acciones-especificas");
    setData(res.data);
  };

  const getAcciones = async () => {
    const res = await API.get("/acciones");
    setAcciones(res.data);
  };

  useEffect(() => {
    getData();
    getAcciones();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/acciones-especificas", form);
    getData();
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Acciones Específicas</h1>

      <form onSubmit={handleSubmit}>
        <select onChange={e => setForm({...form, ID_ACCION: e.target.value})}>
          <option value="">Seleccione acción</option>
          {acciones.map(a => (
            <option key={a.ID_ACCION} value={a.ID_ACCION}>
              {a.NOMBRE_ACCION}
            </option>
          ))}
        </select>

        <input
          placeholder="Nombre específica"
          onChange={e => setForm({...form, NOMBRE_ACCION_ESPECIFICA: e.target.value})}
        />

        <button type="submit">Guardar</button>
      </form>

      <table border="1" style={{ marginTop: "20px", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Acción</th>
            <th>Descripción</th>
          </tr>
        </thead>
        <tbody>
          {data.map(item => (
            <tr key={item.ID_ACCION_ESPECIFICA}>
              <td>{item.ID_ACCION_ESPECIFICA}</td>
              <td>{item.NOMBRE_ACCION}</td>
              <td>{item.NOMBRE_ACCION_ESPECIFICA}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AccionesEspecificas;