import TopNav from "@/components/layout/TopNav";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#020205] text-slate-100 font-sans">
      <TopNav />
      <main className="pt-20 px-6 pb-12 max-w-[1600px] mx-auto">
        {children}
      </main>
    </div>
  );
}
