import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes/AppRoutes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      gcTime: Infinity,
    },
  },
});

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <div className="App">
          <AppRoutes />
        </div>
        <Toaster position="top-center" />
      </QueryClientProvider>
    </>
  );
}

export default App;
