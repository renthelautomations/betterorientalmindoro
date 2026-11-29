import NextLink from "next/link";
import type { ComponentProps } from "react";

// Pages carry 100-230 links; default prefetch hammered the ISR cache (Vercel free-tier overage).
export default function Link({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
