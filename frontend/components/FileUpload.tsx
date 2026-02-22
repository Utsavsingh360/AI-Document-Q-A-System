"use client";

import { useState, useRef } from 'react';
import { UploadCloud, File as FileIcon, Loader2, CheckCircle } from 'lucide-react';

interface FileUploadProps {
    onUploadSuccess: (collectionId: string, filename: string) => void;
}

export default function FileUpload({ onUploadSuccess }: FileUploadProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            const droppedFile = e.dataTransfer.files[0];
            validateAndSetFile(droppedFile);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            validateAndSetFile(e.target.files[0]);
        }
    };

    const validateAndSetFile = (selectedFile: File) => {
        setError(null);
        if (selectedFile.type !== 'application/pdf' && !selectedFile.name.endsWith('.pdf')) {
            setError('Please upload a valid PDF file.');
            return;
        }
        setFile(selectedFile);
    };

    const handleUpload = async () => {
        if (!file) return;

        setIsUploading(true);
        setError(null);

        try {
            const { uploadFile } = await import('@/lib/api');
            const data = await uploadFile(file);
            onUploadSuccess(data.collection_id, file.name);
        } catch (err: any) {
            setError(err.message || 'An error occurred during upload.');
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="w-full flex flex-col items-center animate-float">
            <div
                className={`glass-panel w-full max-w-md p-8 flex flex-col items-center justify-center border-2 border-dashed transition-all duration-300 ${isDragging ? 'border-indigo-400 bg-indigo-500/10' : 'border-white/20'
                    }`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="application/pdf"
                    className="hidden"
                />

                {!file ? (
                    <>
                        <div className="h-20 w-20 rounded-full bg-indigo-500/20 flex items-center justify-center mb-6">
                            <UploadCloud className="w-10 h-10 text-indigo-300" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Upload your Document</h3>
                        <p className="text-sm text-gray-400 text-center mb-6">
                            Drag and drop your PDF here, or click to browse
                        </p>
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            className="px-6 py-2 rounded-full glass-button text-white font-medium"
                        >
                            Select File
                        </button>
                    </>
                ) : (
                    <div className="w-full flex flex-col items-center">
                        <div className="h-16 w-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4">
                            <FileIcon className="w-8 h-8 text-emerald-300" />
                        </div>
                        <p className="text-lg font-medium text-center truncate w-full mb-1">{file.name}</p>
                        <p className="text-xs text-gray-400 mb-6">{(file.size / 1024 / 1024).toFixed(2)} MB</p>

                        <div className="flex gap-4">
                            <button
                                onClick={() => setFile(null)}
                                className="px-4 py-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors text-sm"
                                disabled={isUploading}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleUpload}
                                disabled={isUploading}
                                className="px-6 py-2 rounded-full glass-button text-white font-medium flex items-center gap-2"
                            >
                                {isUploading ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        Processing
                                    </>
                                ) : (
                                    <>
                                        <CheckCircle className="w-4 h-4" />
                                        Upload
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                )}
            </div>
            {error && (
                <div className="mt-4 px-4 py-2 rounded-lg bg-red-500/20 border border-red-500/50 text-red-200 text-sm max-w-md text-center">
                    {error}
                </div>
            )}
        </div>
    );
}
