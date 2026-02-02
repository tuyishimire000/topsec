import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "TopSec Smart Security",
    description: "Advanced Home Intrusion Detection System",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="font-sans min-h-screen bg-slate-950 text-slate-100">
                {children}
            </body>
        </html>
    );
}
