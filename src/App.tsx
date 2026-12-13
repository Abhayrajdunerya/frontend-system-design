import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/home";
import NestedCirclePage from "./pages/nested-circle";
import NotFoundPage from "./pages/not-found";
import CounterPage from "./pages/counter";
import DynamicCheckboxCounterPage from "./pages/dynamic-checkbox-counter";
import InfiniteScroll from "./pages/infinite-scroll";

function App() {
  return (
    <Routes>
      <Route index path="/" element={<HomePage />} />
      <Route index path="/counter" element={<CounterPage />} />
      <Route index path="/nested-circle" element={<NestedCirclePage />} />
      <Route index path="/dynamic-checkbox-counter" element={<DynamicCheckboxCounterPage />} />
      <Route index path="/infinite-scroll" element={<InfiniteScroll />} />
      <Route index path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
