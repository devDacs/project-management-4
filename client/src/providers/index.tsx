import StoreProvider from "@/store/StoreProvider";
import LocalThemeProvider from "./LocalThemeProvider";
import AuthProvider from "./AuthProvider";

const Providers = ({ children }: { children: React.ReactNode }) => (
  <StoreProvider>
    <AuthProvider>
      <LocalThemeProvider>{children}</LocalThemeProvider>
    </AuthProvider>
  </StoreProvider>
);

export default Providers;
