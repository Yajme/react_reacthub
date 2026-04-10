import Layout from "./components/Layout.tsx";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard.tsx";
import Articles from "./pages/Articles.tsx";
import Playground from "./pages/Playground.tsx";
import About from "./pages/About.tsx";
import ArticleDetail from "./pages/ArticleDetail.tsx";
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="/article" element={<Articles />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="/about" element={<About />} />
          <Route path="/article/:id" element={<ArticleDetail />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
