import StoreProvider from "@/store/StoreProvider";
import LocalThemeProvider from "./LocalThemeProvider";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <StoreProvider>
      <LocalThemeProvider>{children}</LocalThemeProvider>
    </StoreProvider>
  );
};

export default Providers;
