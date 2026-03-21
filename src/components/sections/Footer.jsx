import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Mail, Heart, ArrowUp, Code2 } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import { containerVariants, itemVariants } from "../../utils/helper";
import { SOCIAL_LINKS } from "../../utils/data";

const Footer = () => {

    const { isDarkMode } = useTheme();
    const footerRef = useRef(null);
    const isInView = useInView(footerRef, { once: true, margin: "-50px" });
    const { scrollYProgress } = useScroll();
    const scrollY = useTransform(scrollYProgress, [0, 1], [0, -50])

    const scrollToTop = () => { window.scrollTo({ top: 0, behavior: "smooth" }) };

    //Animated Gradient Line Component
    const AnimatedGradientLine = () => {
        return(
        <div className="absolute top-0 left-0 w-full h-0.5 overflow-hidden">
            <motion.div
                className={`h-0.5 bg-linear-to-r
            ${isDarkMode ? "from-transparent via-blue-500 to-transparent"
                        : "from-transparent via-blue-600 to-transparent"}`}
                initial={{ width: "0%", opacity: 0 }}
                animate={isInView ? { width: "100%", opacity: 1 } : {}}
                transition={{ duration: 1.5, ease: "easeInOut" }} />

            <motion.div
                className={`absolute top-0 h-0.5 w-32 bg-linear-to-r hidden md:block
            ${isDarkMode ? "from-transparent via-purple-500 to-transparent"
                        : "from-transparent via-purple-600 to-transparent"}`}
                animate={{ x: ["-50%", "calc(100vw + 50%)"] }}
                transition={{ x: { repeat: Infinity, repeatType: "loop", duration: 6, ease: "linear", delay: 1 } }} />
        </div>)
    }

    const socialItemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: (index) => ({ y: 0, opacity: 1, transition: { delay: index * 0.1 + 0.5, type: "spring",stiffness:300 } })
    };

    return (
        <footer
            ref={footerRef}
            className={`relative overflow-hidden
    ${isDarkMode ? "bg-gray-900 text-white"
                    : "bg-white text-gray-900"}`}>

            {/* Animated Gradient Line */}
            <AnimatedGradientLine />

            {/* Background Elements */}
            <motion.div style={{ y: scrollY }} className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className={`absolute bottom-10 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-3
            ${isDarkMode ? "bg-blue-500" : "bg-blue-400"}`} />

                <div className={`absolute bottom-10 right-1/3 w-48 h-48 rounded-full blur-3xl opacity-5
            ${isDarkMode ? "bg-purple-500" : "bg-purple-400"}`} />
            </motion.div>


            <div className="relative z-10 px-6 py-16">
                <div className="max-w-6xl mx-auto">

                    {/* Main Footer Content */}
                    <motion.div
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        variants={containerVariants}
                        className="text-center space-y-8">

                        {/* Logo */}
                        <motion.div
                            variants={itemVariants}
                            className="space-y-4">

                            <motion.div
                                className="inline-flex items-center space-x-2 text-2xl font-medium"
                                whileHover={{ scale: 1.05 }}
                                transition={{ type: "spring", stiffness: 400 }}>

                                <div className="text-blue-500">
                                    <Code2 size={28} />
                                </div>
                                <span>Whard Ghanem</span>
                            </motion.div>

                            <motion.p
                                variants={itemVariants}
                                className={`text-sm max-w-md mx-auto ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
                                Crafting digital experiences with passion, precision, and a touch of magic.
                            </motion.p>

                        </motion.div>

                        {/* Social Links */}
                        <motion.div
                            variants={itemVariants}
                            className="flex justify-center space-x-6">
                            {SOCIAL_LINKS.map((social, index) => (
                                <motion.a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.1, y: -2}}
                                    whileTap={{ scale: 0.95 }}
                                    variants={socialItemVariants}
                                    initial="hidden"
                                    animate={isInView ? "visible" : "hidden"}
                                    custom={index}
                                    className={`p-3 rounded-full ${social.name==="Github"?"hover:text-black":social.color} backdrop-blur-sm
                                ${isDarkMode ? "bg-gray-800/50 hover:bg-gray-700/50" : "bg-gray-100/50 hover:bg-gray-200/50"}`}>
                                    <social.icon size={20} />
                                </motion.a>
                            ))}
                        </motion.div>

                        {/* Divider */}
                        <motion.div
                            variants={itemVariants}
                            className="flex items-center justify-center space-x-4">

                            <div className={`h-px w-16 ${isDarkMode ? "bg-gray-700" : "bg-gray-300"}`} />

                            <motion.div
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="text-purple-600">
                                <Heart size={16} fill="currentColor" />
                            </motion.div>

                            <div className={`h-px w-16 ${isDarkMode ? "bg-gray-700" : "bg-gray-300"}`} />
                        </motion.div>


                        {/* Copyright */}
                        <motion.div
                            variants={itemVariants}
                            className="space-y-2">
                            <p className={`text-sm ${isDarkMode ? "text-gray-500" : "text-gray-600"}`}>
                                © {new Date().getFullYear()} Whard Ghanem.
                            </p>
                            <p className={`text-xs ${isDarkMode ? "text-gray-600" : "text-gray-500"}`}>
                                Built with React, Framer Motion, and Tailwind CSS
                            </p>
                        </motion.div>

                        {/* Back to Top Button*/}
                        <motion.div variants={itemVariants}>
                            <motion.button
                            onClick={scrollToTop}
                            className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-colors backdrop-blur-sm border cursor-pointer
                            ${isDarkMode?"bg-gray-800/50 hover:bg-gray-700/50 text-gray-400 hover:text-white border-gray-700"
                                        :"bg-gray-100/50 hover:bg-gray-200/50 text-gray-600 hover:text-gray-900 border-gray-300"}`}
                            whileHover={{
                                y:-2,scale:1.05,
                                boxShadow: isDarkMode?"0 10px 25px rgba(59,130,246,0.15)":"0 10px 25px rgba(59,130,246,0.1)"
                            }}
                            whileTap={{scale:0.95}}>
                                <ArrowUp size={16}/>
                                <span>Back to Top</span>
                            </motion.button>
                        </motion.div>

                    </motion.div>
                </div>
            </div>

        </footer>
    )
}

export default Footer