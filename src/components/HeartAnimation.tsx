'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function HeartAnimation({ onComplete }: { onComplete: () => void }) {
    const [opened, setOpened] = useState(false);

    const handleOpen = () => {
        setOpened(true);
        setTimeout(() => {
            onComplete();
        }, 2000); // Transition to next step after animation
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4">
            {!opened && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-gray-500 absolute top-20 text-lg font-medium tracking-widest uppercase"
                >
                    Tap the heart
                </motion.p>
            )}

            {/* The Heart Container */}
            <div className="relative w-64 h-64 md:w-80 md:h-80 cursor-pointer" onClick={!opened ? handleOpen : undefined}>

                {/* Glow behind */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.5, 0.8, 0.5]
                    }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute inset-0 bg-pink-400 blur-3xl rounded-full opacity-50"
                />

                {/* The Heart SVG */}
                <motion.svg
                    viewBox="0 0 32 29.6"
                    className="absolute inset-0 w-full h-full drop-shadow-2xl"
                    animate={opened ? { scale: 5, opacity: 0 } : { scale: [1, 1.05, 1] }}
                    transition={opened ? { duration: 1.5, ease: "circIn" } : { repeat: Infinity, duration: 1.5 }}
                >
                    <path
                        d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2
            c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z"
                        fill="#ec4899"
                    />
                </motion.svg>
            </div>
        </div>
    );
}
