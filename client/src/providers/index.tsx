import StoreProvider from "@/store/StoreProvider";
import { type ReactNode } from "react";

const Providers = ({ children }: { children: ReactNode }) => {
  return <StoreProvider>{children}</StoreProvider>;
};

export default Providers;
