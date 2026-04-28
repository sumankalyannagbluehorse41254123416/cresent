"use client";
import { usePathname } from "next/navigation";
import React from "react";
// import Maintenance from "./home/Maintenance";
import Header from "./Header";
import Footer from "./Footer";

export default function MaintainancePageWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathName = usePathname();
  // const isMaintenance = process.env.NEXT_PUBLIC_MAINTENANCE_MODE === "true";
  // if (isMaintenance && pathName !== "/home") {
  //   return <Maintenance />;
  // }
  return (
    <>
      {pathName !== "/" && <Header />}
      {children}
      {pathName !== "/" && <Footer />}
    </>
  );
}
