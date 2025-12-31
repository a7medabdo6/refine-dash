import { Layout } from "@/components/refine-ui/layout/layout";
import type { PropsWithChildren } from "react";

export default function CustomersLayout({ children }: PropsWithChildren) {
  return <Layout>{children}</Layout>;
}

