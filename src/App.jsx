import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from './components/Hero';
import PremiumGallery from './components/PremiumGallery';
import LoveLetter from './components/LoveLetter';
import GiftingSection from './components/GiftingSection';

function App() {
    const [isGifted, setIsGifted] = useState(false);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="relative min-h-screen overflow-x-hidden selection:bg-rose-200 selection:text-rose-900">
            {/* Background Ambient Elements */}
            <div className="fixed inset-0 pointer-events-none z-0">
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute text-2xl opacity-20"
                        initial={{
                            x: Math.random() * window.innerWidth,
                            y: -100,
                            rotate: 0
                        }}
                        animate={{
                            y: window.innerHeight + 100,
                            rotate: 360,
                            x: `calc(${Math.random() * 100}vw + ${Math.sin(i) * 50}px)`
                        }}
                        transition={{
                            duration: 10 + Math.random() * 20,
                            repeat: Infinity,
                            ease: "linear",
                            delay: Math.random() * 10
                        }}
                    >
                        {i % 2 === 0 ? '🌹' : '🌸'}
                    </motion.div>
                ))}
            </div>

            <main className="relative z-10">
                <Hero mousePos={mousePos} />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32 py-32">
                    <PremiumGallery />
                    <LoveLetter />
                    <GiftingSection isGifted={isGifted} setIsGifted={setIsGifted} />
                </div>
            </main>

            <footer className="py-20 text-center border-t border-rose-100 bg-white/30 backdrop-blur-md">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                >
                    <div className="flex items-center justify-center gap-4 text-3xl mb-6">
                        <span className="animate-float">🌹</span>
                        <span className="animate-float" style={{ animationDelay: '1s' }}>💖</span>
                        <span className="animate-float" style={{ animationDelay: '2s' }}>🌹</span>
                    </div>
                    <p className="text-rose-900 font-bold text-xl tracking-widest uppercase mb-2">
                        Always & Forever
                    </p>
                    <p className="text-rose-700/60 italic font-serif">
                        Made with infinite love for Maha • Rose Day 2026
                    </p>
                </motion.div>
            </footer>
        </div>
    );
}

export default App;
