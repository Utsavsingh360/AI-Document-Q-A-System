"use client";

import { useState } from 'react';
import Head from 'next/head';
import FileUpload from '@/components/FileUpload';
import Chat from '@/components/Chat';

export default function Home() {
    const [collectionId, setCollectionId] = useState<string | null>(null);
    const [filename, setFilename] = useState<string | null>(null);

    const handleUploadSuccess = (id: string, name: string) => {
        setCollectionId(id);
        setFilename(name);
    };

    const handleReset = () => {
        setCollectionId(null);
        setFilename(null);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 relative z-10">
            <Head>
                <title>Anti-Gravity PDF RAG</title>
                <meta name="description" content="AI PDF Interaction App" />
            </Head>

            <header className="mb-12 text-center max-w-2xl animate-floatDelayed">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-purple-300 to-indigo-300 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]">
                    Anti-Gravity Docs
                </h1>
                <p className="text-lg sm:text-xl text-indigo-200/80 font-light">
                    Upload your PDFs and instantly interact with their contents using AI.
                </p>
            </header>

            <main className="w-full flex justify-center items-center flex-1">
                {!collectionId ? (
                    <FileUpload onUploadSuccess={handleUploadSuccess} />
                ) : (
                    <Chat
                        collectionId={collectionId}
                        filename={filename || 'document.pdf'}
                        onReset={handleReset}
                    />
                )}
            </main>

            <footer className="mt-12 text-center text-xs text-white/40">
                <p>Powered by Next.js, FastAPI & ChromaDB</p>
            </footer>
        </div>
    );
}
