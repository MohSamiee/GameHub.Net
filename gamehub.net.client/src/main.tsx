import { ChakraProvider } from "@chakra-ui/react";
import { ThemeProvider } from "next-themes";
import react from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import theme, { config } from "./theme";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { RouterProvider } from "react-router-dom";
import router from "./routes";

const queryClient = new QueryClient();
createRoot(document.getElementById("root")!).render(
  <react.StrictMode>
    <ChakraProvider value={theme}>
      <ThemeProvider attribute="class" defaultTheme={config.initialColorMode}>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
          <ReactQueryDevtools />
        </QueryClientProvider>
      </ThemeProvider>
    </ChakraProvider>
  </react.StrictMode>,
);
