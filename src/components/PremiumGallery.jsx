import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const PremiumGallery = () => {
    const [selectedImg, setSelectedImg] = useState(null);
    const images = [
        { src: '/assets/photo-1.jpg', title: 'The Beauty', subtitle: 'Most gorgeous soul', placeholder: 'M❤️' },
        { src: '/assets/photo-2.jpg', title: 'Our Love', subtitle: 'Better together', placeholder: 'M+S💕' },
        { src: '/assets/photo-3.jpg', title: 'Everlasting', subtitle: 'Boundless affection', placeholder: '🌹' },
        { src: '/assets/photo-4.jpg', title: 'Sweetness', subtitle: 'My everyday smile', placeholder: '🌷' },
        { src: '/assets/photo-5.jpg', title: 'Sweet Memories', subtitle: 'Every second with you', placeholder: '✨' },
    ];

    return (
        <section className="relative">
            <div className="text-center mb-20">
                <h2 className="text-5xl font-black text-rose-950 mb-4 tracking-tight">Our Captured Moments</h2>
                <div className="h-2 w-32 bg-gradient-to-r from-rose-400 to-pink-500 mx-auto rounded-full" />
            </div>

            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
                {images.map((img, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: idx * 0.1 }}
                        className="break-inside-avoid group relative cursor-pointer"
                        onClick={() => setSelectedImg(img)}
                    >
                        {/* Interactive "Show Separate" Hover Effect */}
                        <div className="absolute -inset-4 bg-rose-500/10 rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-all duration-700 -z-10" />

                        <div className="relative overflow-hidden rounded-[2rem] bg-white border-4 border-white shadow-xl group-hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
                            <img
                                src={img.src}
                                alt={img.title}
                                className="w-full h-auto object-cover transition-all duration-1000 group-hover:scale-105"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.parentElement.innerHTML = `
                                        <div class="w-full aspect-[4/5] glass flex items-center justify-center flex-col p-8">
                                            <span class="text-6xl mb-4 animate-float">${img.placeholder}</span>
                                            <p class="text-rose-900 font-bold text-lg uppercase tracking-widest text-center">${img.title}</p>
                                        </div>
                                    `;
                                }}
                            />

                            {/* Hover Reveal / "Show Separate" Overlay */}
                            <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-t from-rose-950/90 via-rose-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    whileInHover={{ y: 0, opacity: 1 }}
                                    className="space-y-2"
                                >
                                    <span className="inline-block bg-white/30 backdrop-blur-md text-white text-[10px] uppercase tracking-[0.2em] px-3 py-1 rounded-full mb-2">Click to Separation</span>
                                    <h3 className="text-2xl font-black text-white leading-tight">{img.title}</h3>
                                    <p className="text-rose-100 text-sm italic opacity-80">{img.subtitle}</p>
                                </motion.div>
                            </div>
                        </div>

                        {/* Number Badge */}
                        <div className="absolute -top-4 -left-4 w-12 h-12 bg-rose-600 rounded-2xl flex items-center justify-center text-white font-black shadow-lg transform group-hover:-rotate-6 transition-transform border border-white/20">
                            {idx + 1}
                        </div>
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImg(null)}
                        className="fixed inset-0 z-[100] bg-rose-950/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 50 }}
                            className="relative max-w-5xl w-full h-auto rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img src={selectedImg.src} alt={selectedImg.title} className="w-full h-auto object-contain max-h-[85vh]" />
                            <div className="absolute bottom-0 inset-x-0 p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
                                <h3 className="text-3xl font-black">{selectedImg.title}</h3>
                                <p className="text-rose-200">{selectedImg.subtitle}</p>
                            </div>
                            <button
                                onClick={() => setSelectedImg(null)}
                                className="absolute top-6 right-6 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full flex items-center justify-center text-white transition-colors"
                            >
                                ✕
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <p className="text-center mt-12 text-rose-800/60 text-sm font-medium tracking-widest uppercase">
                ✨ Click any moment to see it separate ✨
            </p>
        </section>
    );
};

export default PremiumGallery;
