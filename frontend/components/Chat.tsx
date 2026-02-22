"use client";

import { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2 } from 'lucide-react';
import { askQuestion } from '@/lib/api';

interface Message {
    role: 'user' | 'assistant';
    content: string;
}

interface ChatProps {
    collectionId: string;
    filename: string;
    onReset: () => void;
}

export default function Chat({ collectionId, filename, onReset }: ChatProps) {
    const [messages, setMessages] = useState<Message[]>([
        {
            role: 'assistant',
            content: `Hello! I've read "${filename}". What would you like to know about it? ✨`
        }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = input.trim();
        setInput('');
        setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
        setIsLoading(true);

        try {
            const data = await askQuestion(collectionId, userMessage);
            setMessages(prev => [...prev, { role: 'assistant', content: data.answer }]);
        } catch (err: any) {
            setMessages(prev => [
                ...prev,
                { role: 'assistant', content: `Sorry, I encountered an error: ${err.message}` }
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-3xl flex flex-col h-[70vh] glass-panel overflow-hidden animate-fade-in">
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5 backdrop-blur-md">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-500/20 flex items-center justify-center">
                        <Bot className="w-5 h-5 text-indigo-300" />
                    </div>
                    <div>
                        <h2 className="text-lg font-medium text-white">Anti-Gravity AI</h2>
                        <p className="text-xs text-indigo-200/70 truncate max-w-[200px] md:max-w-md">
                            Chatting with: {filename}
                        </p>
                    </div>
                </div>
                <button
                    onClick={onReset}
                    className="text-xs px-3 py-1.5 rounded-full border border-white/20 hover:bg-white/10 transition-colors"
                >
                    Upload Another
                </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`flex items-start gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                    >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-purple-500/20' : 'bg-indigo-500/20'
                            }`}>
                            {msg.role === 'user' ? (
                                <User className="w-4 h-4 text-purple-300" />
                            ) : (
                                <Bot className="w-4 h-4 text-indigo-300" />
                            )}
                        </div>

                        <div className={`max-w-[80%] rounded-2xl p-4 ${msg.role === 'user'
                                ? 'bg-purple-500/20 border border-purple-500/30 text-white rounded-tr-none'
                                : 'bg-white/5 border border-white/10 text-gray-200 rounded-tl-none'
                            }`}>
                            <p className="whitespace-pre-wrap text-sm md:text-base">{msg.content}</p>
                        </div>
                    </div>
                ))}

                {isLoading && (
                    <div className="flex items-start gap-4">
                        <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                            <Bot className="w-4 h-4 text-indigo-300" />
                        </div>
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-4 rounded-tl-none flex items-center gap-2 text-indigo-300">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span className="text-sm">Thinking...</span>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-white/10 bg-black/20">
                <form onSubmit={handleSubmit} className="flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Ask a question about your document..."
                        className="flex-1 glass-input rounded-full px-6 py-3 text-sm"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="w-12 h-12 rounded-full glass-button flex items-center justify-center shrink-0 disabled:opacity-50"
                    >
                        <Send className="w-5 h-5 text-white" />
                    </button>
                </form>
            </div>
        </div>
    );
}
