"use client";

import MobileNav from "@/components/MobileNav";
import Sidebar from "@/components/Sidebar";
import Image from "next/image";
import React from "react";
import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Mock user (replace with real data if backend is connected)
  const mockUser = {
    $id: "mock-id",
    userId: "mock-user-id",
    firstName: "Guest",
    lastName: "User",
    name: "Guest User",
    email: "guest@example.com",
  };

  return (
    <main className="flex h-screen w-full font-inter">
      {/* Sidebar with mock user */}
      <Sidebar user={mockUser} />

      <div className="flex size-full flex-col">
        <div className="root-layout">
          <Image src="/icons/logo.svg" width={30} height={30} alt="logo" />
            <div>
            <MobileNav user={mockUser} />
            </div>
        </div>
        {children}
      </div>
    </main>
  );
}
