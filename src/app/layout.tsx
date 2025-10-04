import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Prefect Flow Visualizer",
    description: "Visualize Prefect flow logs as interactive diagrams",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased">
                {children}
            </body>
        </html>
    );
}

