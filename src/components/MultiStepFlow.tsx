'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import NameEntry from './NameEntry';
import HeartAnimation from './HeartAnimation';
import RopeGallery from './RopeGallery';
import FinalQuestion from './FinalQuestion';

export default function MultiStepFlow({ initialConfig, initialSlides }: { initialConfig: any, initialSlides: any[] }) {
    const [step, setStep] = useState(1);
    const [name, setName] = useState('');

    const nextStep = () => setStep(s => s + 1);

    return (
        <AnimatePresence mode="wait">
            {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <NameEntry onComplete={(n) => { setName(n); nextStep(); }} />
                </motion.div>
            )}
            {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <HeartAnimation onComplete={nextStep} />
                </motion.div>
            )}
            {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <RopeGallery slides={initialSlides} onComplete={nextStep} />
                </motion.div>
            )}
            {step === 4 && (
                <motion.div key="step4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <FinalQuestion config={initialConfig} name={name} />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
