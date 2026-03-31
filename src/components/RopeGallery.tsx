'use client';
import { useState } from 'react';
import { motion, useAnimation, useDragControls } from 'framer-motion';

export default function RopeGallery({ slides, onComplete }: { slides: any[], onComplete: () => void }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const dragControls = useDragControls();

    const handleDragEnd = (event: any, info: any) => {
        // If pulled down far enough
        if (info.offset.y > 100) {
            if (currentIndex < slides.length - 1) {
                setCurrentIndex(c => c + 1);
            } else {
                // End of gallery
                onComplete();
            }
        }
    };

    if (slides.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <p className="text-gray-500 mb-8">No memories added yet.</p>
                <button onClick={onComplete} className="px-6 py-2 bg-pink-500 text-white rounded-full">Skip to End</button>
            </div>
        )
    }

    const currentSlide = slides[currentIndex];

    const variants = {
        fade: {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            exit: { opacity: 0 },
        },
        slide_up: {
            initial: { opacity: 0, y: 50 },
            animate: { opacity: 1, y: 0 },
            exit: { opacity: 0, y: -50 },
        },
        zoom: {
            initial: { opacity: 0, scale: 0.8 },
            animate: { opacity: 1, scale: 1 },
            exit: { opacity: 0, scale: 1.2 },
        }
    };

    const selectedVariant = variants[currentSlide.effect as keyof typeof variants] || variants.fade;

    return (
        <div className="flex flex-col items-center justify-center min-h-screen relative overflow-hidden bg-zinc-900 text-white">

            {/* The visible Slide */}
            <motion.div
                key={currentSlide.id}
                initial="initial"
                animate="animate"
                exit="exit"
                variants={selectedVariant}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute inset-0 flex flex-col items-center justify-center p-8"
            >
                <img
                    src={currentSlide.imageUrl}
                    alt="Memory"
                    className="max-w-full max-h-[70vh] object-contain rounded-2xl shadow-2xl mb-8"
                />
                {currentSlide.caption && (
                    <p className="text-2xl font-serif text-pink-200 text-center bg-black/40 px-6 py-3 rounded-2xl backdrop-blur-sm">
                        {currentSlide.caption}
                    </p>
                )}
            </motion.div>

            {/* The Rope to Pull */}
            <motion.div
                drag="y"
                dragConstraints={{ top: 0, bottom: 200 }}
                dragElastic={0.2}
                onDragEnd={handleDragEnd}
                className="absolute top-0 w-24 flex flex-col items-center cursor-grab active:cursor-grabbing z-50"
            >
                <div className="w-2 h-32 md:h-48 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')] bg-amber-800 shadow-inner rounded-b-full"></div>
                <div className="w-12 h-12 bg-amber-700 rounded-full shadow-lg border-b-4 border-amber-900 flex items-center justify-center text-xs font-bold text-white/50 ring-4 ring-amber-800 ring-opacity-50">
                    PULL
                </div>
            </motion.div>

            <div className="absolute bottom-8 text-white/50 text-sm tracking-widest font-mono">
                {currentIndex + 1} / {slides.length}
            </div>
        </div>
    );
}
