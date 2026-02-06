import Link from "next/link";
import Image from "next/image";
import { ReactNode } from "react";
import { redirect } from "next/navigation";

import { isAuthenticated } from "@/lib/actions/auth.action";

const Layout = async ({ children }: { children: ReactNode }) => {
  const isUserAuthenticated = await isAuthenticated();
  if (!isUserAuthenticated) redirect("/sign-in");

  return (
    <div className="root-layout">
      <nav className="flex items-center justify-between mb-8 p-6 rounded-2xl border border-glass-100 bg-dark-200/50 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="p-2 rounded-xl bg-gradient-to-r from-primary-200 to-accent-100 shadow-glow group-hover:shadow-glow-accent transition-all duration-300">
            <Image src="/logo.svg" alt="Nervio Logo" width={32} height={28} style={{ width: 'auto', height: 'auto' }} />
          </div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-primary-100 to-accent-100 bg-clip-text text-transparent">
            Nervio
          </h2>
        </Link>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full bg-dark-300/50 border border-glass-100">
            <div className="w-2 h-2 rounded-full bg-success-100 animate-pulse"></div>
            <span className="text-sm text-light-200">AI Ready</span>
          </div>
        </div>
      </nav>

      <div className="animate-fadeIn">
        {children}
      </div>
    </div>
  );
};

export default Layout;
