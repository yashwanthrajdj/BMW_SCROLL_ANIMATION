import type { Metadata } from "next";
import { Orbitron, Rajdhani } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
    subsets: ["latin"],
    variable: "--font-orbitron",
    display: "swap",
    weight: ["400", "500", "600", "700", "800", "900"],
});

const rajdhani = Rajdhani({
    subsets: ["latin"],
    variable: "--font-rajdhani",
    display: "swap",
    weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
    title: "BMW M4 Competition | The Ultimate Driving Machine",
    description:
        "Experience the BMW M4 Competition — S58 twin-turbo inline-6, 530HP, M xDrive AWD, Carbon Core construction. Engineered to dominate. Built to drift.",
    keywords: [
        "BMW",
        "M4 Competition",
        "M4 CSL",
        "M Performance",
        "twin-turbo",
        "inline-6",
        "S58",
        "drift",
        "M xDrive",
    ],
    openGraph: {
        title: "BMW M4 Competition | The Ultimate Driving Machine",
        description:
            "Experience the BMW M4 Competition — Engineered to dominate. Built to drift.",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${orbitron.variable} ${rajdhani.variable}`}>
            <body className="antialiased">{children}</body>
        </html>
    );
}
