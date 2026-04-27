import Sidebar from "./components/Sidebar";
import Acciones from "./pages/Acciones";
import AccionesEspecificas from "./pages/AccionesEspecificas";

function App() {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ width: "100%" }}>
        <Acciones />
        <AccionesEspecificas />
      </div>
    </div>
  );
}

export default App;