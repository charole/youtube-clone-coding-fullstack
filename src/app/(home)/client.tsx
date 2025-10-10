"use client";

import { trpc } from "@/trpc/client";

export const PageClient = () => {
  const [data] = trpc.hello.useSuspenseQuery({ text: "KunHee" });

  return <div>Client components says: {data.greeting}</div>;
};
