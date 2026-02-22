import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
    title: 'Anti-Gravity Docs | AI PDF Interaction',
    description: 'Upload your PDFs and chat with them using powerful RAG AI.',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>
                {/* Floating background elements */}
                <div className="fixed top-[20%] left-[10%] w-64 h-64 rounded-full bg-indigo-500/10 blur-[100px] animate-pulseGlow pointer-events-none"></div>
                <div className="fixed bottom-[20%] right-[10%] w-80 h-80 rounded-full bg-purple-500/10 blur-[100px] animate-pulseGlow pointer-events-none" style={{ animationDelay: '2s' }}></div>
                {children}
            </body>
        </html>
    )
}
