import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/home";
import NestedCirclePage from "./pages/nested-circle";
import NotFoundPage from "./pages/not-found";
import CounterPage from "./pages/counter";

function App() {
  return (
    <Routes>
      <Route index path="/" element={<HomePage />} />
      <Route index path="/counter" element={<CounterPage />} />
      <Route index path="/nested-circle" element={<NestedCirclePage />} />
      <Route index path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
