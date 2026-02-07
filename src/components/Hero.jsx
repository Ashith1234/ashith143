import { motion } from 'framer-motion';

const Hero = ({ mousePos }) => {
    return (
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-rose-50 via-white to-pink-100">
            {/* Dynamic Background Circle */}
            <motion.div
                className="absolute w-[600px] h-[600px] bg-rose-200/20 rounded-full blur-[120px] pointer-events-none"
                animate={{
                    x: (mousePos.x - window.innerWidth / 2) * 0.1,
                    y: (mousePos.y - window.innerHeight / 2) * 0.1,
                }}
            />

            <div className="text-center relative z-10 px-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="mb-12 relative inline-block"
                >
                    <div className="relative">
                        <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="text-8xl md:text-9xl cursor-default filter drop-shadow-2xl relative z-10"
                        >
                            🌹
                        </motion.div>

                        {/* Floating Memory Polaroid */}
                        <motion.div
                            initial={{ opacity: 0, x: -50, rotate: -15 }}
                            animate={{ opacity: 1, x: -100, rotate: -10 }}
                            transition={{ duration: 1.5, delay: 1, ease: "easeOut" }}
                            className="absolute top-0 left-0 hidden md:block"
                        >
                            <div className="bg-white p-2 pb-6 shadow-2xl rounded-sm transform -rotate-6 border border-rose-100">
                                <img src="/assets/photo-4.jpg" className="w-24 h-24 object-cover grayscale-[0.3] hover:grayscale-0 transition-all duration-500" alt="Memory" />
                            </div>
                        </motion.div>

                        <motion.div
                            className="absolute -top-4 -right-4 text-4xl"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                        >
                            ✨
                        </motion.div>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    <h1 className="text-6xl md:text-9xl font-black tracking-tighter text-rose-950 mb-6 font-serif">
                        For My <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-700 via-pink-600 to-rose-800">Maha</span>
                    </h1>

                    <p className="text-xl md:text-3xl text-rose-800/70 font-light tracking-[0.2em] uppercase italic">
                        Celebrating the purest rose in my garden of life
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.5 }}
                    className="mt-16"
                >
                    <div className="w-px h-24 bg-gradient-to-b from-rose-300 to-transparent mx-auto animate-pulse" />
                    <p className="mt-4 text-rose-400 font-bold text-sm tracking-widest uppercase">Scroll to Explore</p>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
