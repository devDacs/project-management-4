import StoreProvider from "@/store/StoreProvider";
import { type ReactNode } from "react";
import LocalThemeProvider from "./LocalThemeProvider";

const Providers = ({ children }: { children: ReactNode }) => {
  return (
    <StoreProvider>
      <LocalThemeProvider>{children}</LocalThemeProvider>
    </StoreProvider>
  );
};

export default Providers;
