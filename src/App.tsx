import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <>
      <div className="App">
        <AppRoutes />
      </div>
      <Toaster position="top-center" />
    </>
  );
}

export default App;
