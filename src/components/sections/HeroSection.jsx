import { motion, useScroll, useTransform, } from 'framer-motion';
import { ArrowDown, Download, Mail, } from "lucide-react";
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { useTheme } from '../../context/ThemeContext';
import { containerVariants, itemVariants } from '../../utils/helper';
import { SOCIAL_LINKS } from '../../utils/data';

import resume from '../../assets/whard-ghanem.pdf'
import PROFILE_PIC_SQUARE from '../../assets/images/profile-picture-square.jpg';
import PROFILE_PIC_PORTRAIT from '../../assets/images/profile-picture-portrait.jpg';



const HeroSection = () => {

    const { isDarkMode } = useTheme();

    const { scrollY } = useScroll();
    const heroY = useTransform(scrollY, [0, 500], [0, -100]);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth" });
        }
    };

    const textVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut", } }
    }

    const imageVariants = {
        hidden: { x: 50, opacity: 0 },
        visible: { x: 0, opacity: 1, transition: { duration: 1, ease: "easeOut", delay: 0.5, } }
    };

    return (
        <div className={`min-h-screen transition-all duration-500 overflow-hidden
    ${isDarkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"}`}>

            {/* Hero Section*/}
            <motion.section
                id='home'
                className='min-h-screen flex items-center justify-center relative px-6 pt-10'>

                <div className='absolute inset-0 overflow-hidden pointer-events-none' style={{ y: heroY }}>
                    <motion.div
                        animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360], }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear", }}
                        className={`absolute top-20 right-20 w-64 rounded-full blur-3xl opacity-10 pointer-events-none
                ${isDarkMode ? "bg-blue-500" : "bg-blue-400"}`}
                    />

                    <motion.div
                        animate={{ scale: [1, 1.1, 1], rotate: [360, 180, 0], }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear", }}
                        className={`absolute bottom-20 left-20 w-48 h-48 rounded-full blur-3xl opacity-10 pointer-events-none
                    ${isDarkMode ? "bg-purple-500" : "bg-purple-400"}`}
                    />

                </div>

                <div className='max-w-7xl mx-auto w-full z-10 mt-14 sm:mt-20'>
                    {/*Mobile Layout - Centered*/}
                    <div className='block lg:hidden'>
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={containerVariants}
                            className="text-center"
                        >
                            {/*Profile Image - Mobile*/}
                            <motion.div variants={imageVariants} className='mb-10'>
                                <div className='w-40 h-40 mx-auto relative'>
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        className={`w-full h-40 rounded-2xl overflow-hidden border-4 shadow-2xl
                                    ${isDarkMode ? "border-gray-800" : "border-gray-300"}`}>
                                        <img src={PROFILE_PIC_SQUARE} alt="Profile Picture" className='w-full h-full object-cover' />
                                    </motion.div>


                                    {/* Removed Animated Border On Mobile Screens for Smoother Experience*/}
                                    {/*Outer Border*/}
                                    {/* <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 20, repeat: Infinity, ease: "linear", }}
                                        className='absolute -inset-2 rounded-2xl border border-blue-500/20'
                                    /> */}
                                </div>
                            </motion.div>

                            {/* Content Mobile */}
                            <motion.div
                                variants={textVariants}
                                className={`text-sm uppercase tracking-widest mb-4
                            ${isDarkMode ? "text-gray-500" : "text-gray-600"}`}>
                                Software Engineer <br/>Front-End Developer
                            </motion.div>

                            <motion.h1
                                variants={itemVariants}
                                className='text-3xl md:text-5xl font-light mb-6 leading-tight'>
                                <span className={`${isDarkMode ? "text-white" : "text-gray-900"}`}>
                                    Building Digital
                                </span>
                                <span className='text-blue-500 font-medium ml-2'>
                                    Experiences
                                </span>
                                <br />
                                <span className={`${isDarkMode ? "text-white" : "text-gray-900"}`}>
                                    That Matter
                                </span>
                            </motion.h1>

                            <motion.p
                                variants={itemVariants}
                                className={`text-base md-text-lg mb-8 max-w-xl mx-auto font-light leading-relaxed
                            ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
                                I craft beautiful, functional web applications with modern
                                technologies and toughtful user experiences.
                            </motion.p>

                            {/*CTA Button - Mobile*/}
                            <motion.div
                                variants={itemVariants}
                                className='flex flex-col sm:flex-row gap-4 justify-center items-center mb-4'>

                                <motion.a
                                    href={resume}
                                    download
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => scrollToSection("work")}
                                    className='flex gap-2 bg-blue-500 hover:bg-blue-600 border border-blue-500 hover:border-blue-600 text-white px-8 py-3 rounded-full text-sm uppercase tracking-wider font-medium'
                                >
                                    <Download size={16}/>Download Resume
                                </motion.a>
                                <motion.button
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => scrollToSection("contact")}
                                    className={`border px-17 py-3 text-sm uppercase tracking-wider rounded-full font-medium
                                ${isDarkMode ? "border-gray-700 hover:border-gray-600 text-gray-300"
                                            : "border-gray-300 hover:border-gray-400 text-gray-700"}`}
                                >
                                    Contact Me
                                </motion.button>
                            </motion.div>


                            {/*Social Links - Mobile*/}
                            <motion.div
                                variants={itemVariants}
                                className='flex justify-center space-x-6 mb-10'>

                                {SOCIAL_LINKS.map((social, index) => (
                                    <motion.a
                                        key={index}
                                        href={social.url}
                                        target="_blank"
                                        rel='noopener noreferrer'
                                        whileHover={{ y: -3, scale: 1.1 }}
                                        className={`p-3 rounded-full transition-colors
                                    ${isDarkMode ? "text-gray-400 hover:text-white hover:bg-gray-800"
                                                : "text-gray-600 hover:text-gray-900 hover:bg-gray-200"}`}>
                                        <social.icon size={20} />
                                    </motion.a>
                                ))
                                }

                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Desktop Layout - Split */}
                    <div className='hidden lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center'>

                        {/* Left Column - Content */}
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={containerVariants}
                            className='text-left'>

                            <motion.h1
                                variants={itemVariants}
                                className='text-5xl xl:text-7xl font-light mb-6 leading-tight'>

                                <span className={`${isDarkMode ? "text-white" : "text-gray-900"}`}>
                                    Building Digital
                                </span>
                                <br />
                                <span className='text-blue-500 font-medium'>
                                    Experiences
                                </span>
                                <br />
                                <span className={`${isDarkMode ? "text-white" : "text-gray-900"}`}>
                                    That Matter
                                </span>
                            </motion.h1>

                            <motion.p
                                variants={itemVariants}
                                className={`text-xl mb-10 font-light leading-relaxed max-w-lg
                            ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>

                                I craft beautiful, functional web applications with modern
                                technologies and thoughtful user experiences.

                            </motion.p>

                            {/* CTA Buttons - Desktop */}
                            <motion.div
                                variants={itemVariants}
                                className='flex gap-6 mb-6'>
                                <motion.a
                                    download
                                    href={resume}
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    className='flex gap-2 bg-blue-500 hover:bg-blue-600 border border-blue-500 hover:border-blue-600 text-white px-8 py-4 rounded-full text-sm uppercase tracking-wider font-medium cursor-pointer'>
                                    <Download size={16}/>
                                    Download Resume
                                </motion.a>

                                <motion.button
                                    whileHover={{ y: -2 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => scrollToSection("contact")}
                                    className={`border px-8 py-4 rounded-full text-sm uppercase tracking-wider font-medium cursor-pointer
                                ${isDarkMode ? "border-gray-700 hover:border-gray-600 text-gray-300"
                                            : "border-gray-300 hover:border-gray-400 text-gray-700"}`}>
                                    Contact Me
                                </motion.button>
                            </motion.div>

                            {/* Social Links - Desktop */}
                            <motion.div
                                variants={itemVariants}
                                className='flex space-x-6 mb-12'>

                                {SOCIAL_LINKS.map((social, index) => (
                                    <motion.a
                                        key={index}
                                        href={social.url}
                                        target="_blank"
                                        rel='noopener noreferrer'
                                        whileHover={{ y: -3, scale: 1.1 }}
                                        className={`p-3 rounded-full transition-colors cursor-pointer z-50 relative
                                    ${isDarkMode ? "text-gray-400 hover:text-white hover:bg-gray-800"
                                                : "text-gray-600 hover:text-gray-900 hover:bg-gray-200"}`}>
                                        <social.icon size={20} />
                                    </motion.a>
                                ))
                                }

                            </motion.div>
                        </motion.div>

                        {/* Right Column - Profile Picture */}
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={imageVariants}
                            className='flex justify-center lg:justify-center pb-14 pl-10.5'>
                            <div className='relative'>
                                {/* Tech Stack - Desktop */}
                                <motion.div
                                    variants={itemVariants}
                                    className={`w-max gap-4 flex items-center justify-center text-md uppercase tracking-widest absolute -top-16 -left-13 ${isDarkMode ? "text-gray-600" : "text-gray-500"}`} >
                                        <div>Software Engineer</div>
                                        <div className='text-5xl pb-1'>•</div>
                                        <div>Front-End Developer </div>
                                </motion.div>
                                
                                {/* Outer Borders */}
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    className='absolute -inset-4 rounded-3xl border border-blue-500/20 pointer-events-none' />
                                <motion.div
                                    animate={{ rotate: -360 }}
                                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                                    className='absolute -inset-8 rounded-3xl border border-purple-500/10 pointer-events-none' />

                                <motion.div
                                    whileHover={{scale:1.02}}
                                    className={`w-80 h-96 rounded-3xl overflow-hidden border-4 shadow-2xl
                                ${isDarkMode ? "border-gray-800" : "border-gray-300"}`}>
                                    <img src={PROFILE_PIC_PORTRAIT} alt="Profile Picture"
                                        className='w-full h-full object-cover' />
                                </motion.div>

                                

                            </div>
                        </motion.div>
                    </div>

                </div>

                {/* Scroll Indicator*/}
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className='absolute bottom-4 md:bottom-14 left-1/2 transform -translate-x-1/2'
                >
                    <ArrowDown size={30} className={`${isDarkMode ? "text-gray-600" : "text-gray-400"}`} />
                </motion.div>

            </motion.section>

        </div>
    )
}

export default HeroSection