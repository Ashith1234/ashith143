import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Mail, X } from 'lucide-react';

const LoveLetter = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <section className="flex justify-center py-20">
            <div className="relative max-w-2xl w-full">
                <motion.div
                    whileHover={{ scale: 1.02 }}
                    onClick={() => setIsOpen(true)}
                    className={`cursor-pointer group relative bg-rose-600 rounded-3xl p-1 shadow-2xl transform transition-transform ${isOpen ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100'}`}
                >
                    <div className="bg-rose-50 rounded-2xl p-12 border-2 border-dashed border-rose-300 flex flex-col items-center gap-6">
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="text-rose-500"
                        >
                            <Mail size={80} strokeWidth={1} />
                        </motion.div>
                        <div className="text-center">
                            <h3 className="text-3xl font-black text-rose-950 mb-2">A Secret for Maha</h3>
                            <p className="text-rose-700 font-medium">Click to open your special invitation</p>
                        </div>
                    </div>

                    <div className="absolute top-4 right-4 text-3xl animate-pulse">💝</div>
                </motion.div>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, y: 100, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-rose-950/20 backdrop-blur-xl"
                        >
                            <motion.div
                                className="relative bg-white w-full max-w-2xl rounded-[3rem] p-12 shadow-[0_50px_100px_-20px_rgba(225,29,72,0.5)] border border-rose-100"
                                layoutId="letter"
                            >
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="absolute top-8 right-8 text-rose-300 hover:text-rose-600 transition-colors"
                                >
                                    <X size={32} />
                                </button>

                                <div className="prose prose-rose max-w-none">
                                    <div className="flex items-center gap-4 mb-10">
                                        <span className="text-5xl">💌</span>
                                        <h2 className="text-4xl font-black text-rose-900 m-0">My Dearest Maha,</h2>
                                    </div>

                                    <div className="text-xl leading-relaxed text-rose-800 space-y-8 font-medium">
                                        <p>
                                            Words often fall short when I try to describe how much you mean to me.
                                            Like a rose that blooms more beautifully with each passing day,
                                            my love for you grown stronger, deeper, and more vibrant with every
                                            moment we share.
                                        </p>
                                        <p>
                                            You are the fragrance that fills my world, the color that brightens
                                            my gray days, and the thorns that protect my heart. Today, on Rose
                                            Day, I don't just want to give you a flower – I want to promise you
                                            a lifetime of them.
                                        </p>
                                        <div className="pt-8 border-t border-rose-100">
                                            <p className="italic text-rose-500 font-black text-3xl mb-2 font-serif">
                                                Always your biggest admirer,
                                            </p>
                                            <p className="text-rose-950 text-4xl font-bold tracking-tighter">
                                                Your Special Someone ❤️
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="absolute -bottom-12 -right-12 text-[120px] opacity-10 pointer-events-none select-none">
                                    🌹
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </section>
    );
};

export default LoveLetter;
