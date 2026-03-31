'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function NameEntry({ onComplete }: { onComplete: (name: string) => void }) {
    const [name, setName] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (name.trim()) onComplete(name);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
            <motion.form
                onSubmit={handleSubmit}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="bg-white/70 backdrop-blur-md p-8 sm:p-12 rounded-3xl shadow-xl max-w-md w-full border border-pink-100 flex flex-col items-center"
            >
                <h1 className="text-3xl font-serif text-pink-500 mb-6 text-center">
                    Who is this for?
                </h1>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name..."
                    className="w-full text-center text-xl bg-transparent border-b-2 border-pink-300 py-3 outline-none focus:border-pink-500 transition-colors mb-8 text-black"
                    required
                />
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="bg-pink-500 text-white px-8 py-3 rounded-full text-lg font-medium shadow-md shadow-pink-200"
                >
                    Let's Start
                </motion.button>
            </motion.form>
        </div>
    );
}
