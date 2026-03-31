'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function FinalQuestion({ config, name }: { config: any, name: string }) {
    const [accepted, setAccepted] = useState(false);
    const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

    const finalQuestion = config.finalQuestion || "Will you be my partner?";
    const yesText = config.yesText || "Yes";
    const noText = config.noText || "No";

    // Playful dodge for the 'No' button
    const handleNoHover = () => {
        const maxX = 150;
        const maxY = 150;
        const randomX = Math.floor(Math.random() * maxX * 2) - maxX;
        const randomY = Math.floor(Math.random() * maxY * 2) - maxY;
        setNoPosition({ x: randomX, y: randomY });
    };

    if (accepted) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen bg-pink-100 p-4">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="bg-white p-12 rounded-3xl shadow-2xl text-center border-4 border-pink-300"
                >
                    <h1 className="text-4xl font-serif text-pink-600 mb-4">Yay!!! 🎉</h1>
                    <p className="text-xl text-gray-700 font-medium">I'm so happy, {name}!</p>
                    <div className="mt-8 text-6xl animate-bounce">💖</div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="bg-white/80 backdrop-blur-md p-8 sm:p-12 rounded-3xl shadow-2xl max-w-lg w-full text-center border border-pink-100"
            >
                <span className="text-pink-400 font-medium tracking-widest text-sm uppercase mb-4 block">To {name}</span>
                <h1 className="text-3xl sm:text-4xl font-serif text-gray-800 mb-12 shadow-sm p-4 rounded-xl bg-pink-50/50">
                    {finalQuestion}
                </h1>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setAccepted(true)}
                        className="bg-pink-500 text-white px-10 py-4 rounded-full text-xl font-bold shadow-lg shadow-pink-200 w-48 transition-all hover:bg-pink-600"
                    >
                        {yesText}
                    </motion.button>

                    <motion.button
                        animate={{ x: noPosition.x, y: noPosition.y }}
                        onHoverStart={handleNoHover}
                        onClick={handleNoHover}
                        className="bg-gray-200 text-gray-700 px-10 py-4 rounded-full text-xl font-bold shadow-md w-48 relative"
                    >
                        {noText}
                    </motion.button>
                </div>
            </motion.div>
        </div>
    );
}
