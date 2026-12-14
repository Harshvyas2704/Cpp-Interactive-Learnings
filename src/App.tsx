import { BrowserRouter, Route, Routes } from "react-router";
import { Layout } from "./components/Layout.tsx";
import { ProgressProvider } from "./components/ProgressProvider.tsx";
import { HomePage } from "./pages/HomePage.tsx";
import { NotFoundPage } from "./pages/NotFoundPage.tsx";
import { ProgressPage } from "./pages/ProgressPage.tsx";
import { TopicPage } from "./pages/TopicPage.tsx";

/** Routes without the router, so tests can render them inside a MemoryRouter. */
export function AppRoutes() {
  return (
    <ProgressProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/topics/:slug" element={<TopicPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </ProgressProvider>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
