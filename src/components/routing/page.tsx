"use client";
import { useRouter } from "next/navigation";

const page = () => {
  const router = useRouter();
  router.push("/auth");

  return <div></div>;
};

export default page;
