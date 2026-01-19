import { BrowserRouter, Route, Routes } from "react-router";
import LayoutMain from "./layout/layout-main";
import PageComponents from "./pages/page-components";
import PageHome from "./pages/page-home";
import PagePhotoDetails from "./pages/page-photo-details";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { NuqsAdapter } from "nuqs/adapters/react-router/v7";
import { Toaster } from "sonner";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>
        <Toaster theme="dark" richColors />
        <BrowserRouter>
          <Routes>
            <Route element={<LayoutMain />}>
              <Route index element={<PageHome />} />
              <Route path="/components" element={<PageComponents />} />
              <Route path="/photos/:id" element={<PagePhotoDetails />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </NuqsAdapter>
    </QueryClientProvider>
  )
}