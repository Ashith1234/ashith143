import { motion, AnimatePresence } from 'framer-motion';
import { Heart } from 'lucide-react';

const GiftingSection = ({ isGifted, setIsGifted }) => {
    return (
        <section className="text-center py-20 relative">
            <AnimatePresence>
                {!isGifted ? (
                    <motion.div
                        key="pre-gift"
                        exit={{ opacity: 0, scale: 0.5, y: -100 }}
                        transition={{ duration: 1 }}
                        className="space-y-12"
                    >
                        <h2 className="text-5xl md:text-7xl font-black text-rose-950 font-serif leading-tight">
                            One Last Surprise,<br />My Beautiful <span className="text-gradient">Maha</span>
                        </h2>

                        <p className="text-xl text-rose-800/70 font-medium">
                            Would you accept this digital rose as a symbol of my eternal love?
                        </p>

                        <motion.button
                            whileHover={{ scale: 1.1, rotate: [0, -2, 2, 0] }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => setIsGifted(true)}
                            className="group relative inline-flex items-center gap-4 bg-rose-600 text-white px-12 py-6 rounded-full text-2xl font-black shadow-[0_20px_50px_rgba(225,29,72,0.4)] hover:shadow-[0_25px_60px_rgba(225,29,72,0.5)] transition-all"
                        >
                            <span>Accept Your Rose</span>
                            <motion.span
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                            >
                                🌹
                            </motion.span>

                            <div className="absolute -inset-2 bg-rose-600/30 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="post-gift"
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="space-y-8 glass p-10 md:p-16 rounded-[3rem] md:rounded-[4.5rem] relative overflow-hidden rose-shadow"
                    >
                        {/* Confetti Animation Effect */}
                        <div className="absolute inset-0 pointer-events-none">
                            {[...Array(40)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="absolute text-4xl"
                                    initial={{
                                        x: "50%",
                                        y: "50%",
                                        opacity: 1,
                                        scale: 0
                                    }}
                                    animate={{
                                        x: `${Math.random() * 100}%`,
                                        y: `${Math.random() * 100}%`,
                                        opacity: 0,
                                        scale: [1, 2, 0.5],
                                        rotate: [0, 180, 360]
                                    }}
                                    transition={{ duration: 3, delay: Math.random() * 0.5, ease: "easeOut" }}
                                >
                                    {i % 3 === 0 ? '🌹' : i % 3 === 1 ? '✨' : '💖'}
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                rotate: [0, 5, -5, 0]
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="inline-block bg-rose-50 p-6 rounded-full shadow-inner mb-4"
                        >
                            <Heart size={64} fill="#be123c" stroke="none" />
                        </motion.div>

                        <h2 className="text-5xl md:text-7xl font-black text-rose-950 m-0 leading-tight">
                            🎊 Congratulations <span className="text-gradient">Maha</span>! 🎊
                        </h2>

                        <div className="max-w-3xl mx-auto space-y-6">
                            <p className="text-2xl md:text-3xl font-bold text-rose-900 tracking-tight leading-relaxed">
                                You've accepted my Rose Day proposal!
                            </p>
                            <p className="text-xl md:text-2xl text-rose-800/90 font-medium leading-relaxed italic">
                                "This marks the beginning of our beautiful journey together.
                                Every rose from now on will remind me of you."
                            </p>
                            <p className="text-3xl font-serif text-rose-600 italic mt-8 font-black">
                                You've made me the happiest person in the world, Maha! 🌹
                            </p>
                        </div>


                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 relative z-10">
                            {[
                                { icon: '💌', label: 'Love Letters' },
                                { icon: '🌷', label: 'Daily Roses' },
                                { icon: '✨', label: 'Special Dates' },
                                { icon: '🎁', label: 'Surprises' }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 + (i * 0.1) }}
                                    className="p-6 bg-white/90 rounded-3xl shadow-xl flex flex-col items-center border-2 border-rose-50 hover:border-rose-200 transition-all hover:scale-105"
                                >
                                    <span className="text-5xl mb-4">{item.icon}</span>
                                    <span className="font-black text-rose-950 text-sm md:text-base uppercase tracking-widest">{item.label}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default GiftingSection;
