import emailjs from 'emailjs-com';
import { useState, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Send } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";
import { CONTACT_INFO, SOCIAL_LINKS } from "../../utils/data";
import { containerVariants, itemVariants } from "../../utils/helper";
import TextInput from "../input/TextInput";
import SuccessModal from "../SuccessModal";

const ContactSection = () => {
    const { isDarkMode } = useTheme();
    const [formData, setFormData] = useState({ name: "", email: "", message: "", });
    const [showSuccess, setShowSuccess] = useState(false);
    const [IsSubmitting, setIsSubmitting] = useState(false);

    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
    const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"], });
    const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

    const handleInputChange = (key, value) => {
        setFormData({
            ...formData,
            [key]: value,
        })
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        emailjs.send(
            'service_jkfw5vc',
            'template_eohvw9d',
            {
                name: formData.name,
                email: formData.email,
                message: formData.message,
            },
            'vw53aWMTZ5Fl2KTfI'
          ).then((result) => {
            setShowSuccess(true);
            setIsSubmitting(false);
            setFormData({ name: "", email: "", message: "" });
        }, (error) => {
            alert("Error sending email");
            setIsSubmitting(false);
        });
        
    }
        
        

    return (
        <section
            id="contact"
            ref={sectionRef}
            className={`py-24 px-6 relative overflow-hidden
    ${isDarkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"}`}>

            {/* Background Elements */}
            <motion.div style={{ y }} className="absolute inset-0 overflow-hidden">
                <div className={`absolute top-20 left-1/4 w-72 h-72 rounded-full blur-3xl opacity-5
            ${isDarkMode ? "bg-blue-500" : "bg-blue-400"}`} />

                <div className={`absolute bottom-40 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-5
            ${isDarkMode ? "bg-purple-500" : "bg-purple-400"}`} />
            </motion.div>

            <div className="max-w-6xl mx-auto relative z-10">

                {/* Section Header */}
                <motion.div
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={containerVariants}
                    className="text-center mb-20">

                    <motion.div
                        variants={itemVariants}
                        className={`text-sm uppercase tracking-widest mb-4
                ${isDarkMode ? "text-gray-500" : "text-gray-600"}`}>
                        Let's Connect
                    </motion.div>

                    <motion.h2
                        variants={itemVariants}
                        className="text-3xl md:text-5xl font-light mb-6">
                        Get in <span className="text-blue-500 font-medium"> Touch</span>
                    </motion.h2>

                    <motion.p
                        variants={itemVariants}
                        className={`text-xl max-w-2xl mx-auto ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>
                        Ready to start your next project? Let's discuss how we can bring your ideas to life.
                    </motion.p>

                </motion.div>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Contact Form*/}
                    <motion.div
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        variants={containerVariants}>

                        <motion.div
                            variants={itemVariants}
                            className={`p-7.25 rounded-2xl border backdrop-blur-sm
                        ${isDarkMode ? "bg-gray-800/50 border-gray-700"
                                    : "bg-gray-50/80 border-gray-200"}`}>

                            <h3 className="text-2xl font-medium mb-8">Send me a Message</h3>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid md:grid-cols-2 gap-6">
                                    <TextInput
                                        isDarkMode={isDarkMode}
                                        value={formData.name}
                                        name="name"
                                        handleInputChange={(text) => handleInputChange("name", text)}
                                        label="Your Name" />

                                    <TextInput
                                        isDarkMode={isDarkMode}
                                        value={formData.email}
                                        name="email"
                                        handleInputChange={(text) => handleInputChange("email", text)}
                                        label="Email Address" />
                                </div>
                                <TextInput
                                    isDarkMode={isDarkMode}
                                    value={formData.message}
                                    name="message"
                                    handleInputChange={(text) => handleInputChange("message", text)}
                                    textarea={true} 
                                    label="Your Message" />


                                <motion.button
                                type="submit"
                                    disabled={IsSubmitting}
                                    whileHover={{ y: -2, scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    className="w-full bg-blue-500 hover:bg-blue-600 disabled:bg-blue-400 text-white py-4 rounded-xl text-sm uppercase tracking-wider font-medium flex items-center justify-center space-x-2 cursor-pointer"
                                >

                                    {IsSubmitting ? (
                                        <>
                                            <motion.div
                                                animate={{ rotate: 360 }}
                                                transition={{
                                                    duration: 1, repeat: Infinity, ease: "linear",
                                                }}
                                                className="w-4 h-4 border-2 border-white border-t-transparent rounded-full" />

                                            <span>Sending</span>
                                        </>
                                    ) : (
                                        <>
                                            <Send size={18} />
                                            <span>Send Message</span>
                                        </>

                                    )}
                                </motion.button>
                            </form>


                        </motion.div>

                    </motion.div>

                    {/* Contact Info & Social Links*/}
                    <motion.div
                        initial="hidden"
                        animate={isInView ? "visible" : "hidden"}
                        variants={containerVariants}
                        className="space-y-16">

                        {/* Contact Information */}
                        <motion.div variants={itemVariants}>
                            <h3 className="text-2xl font-medium mb-6">Contact Information</h3>
                            <div className="space-y-4">

                                {CONTACT_INFO.map((info, index) => (
                                    <motion.div
                                        key={info.label}
                                        variants={itemVariants}
                                        whileHover={{ x: 4 }}
                                        className={`flex items-center space-x-4 p-4 rounded-xl transition-colors
                                    ${isDarkMode ? "bg-gray-800/30 hover:bg-gray-800/50"
                                                : "bg-gray-50/50 hover:bg-gray-100/50"}`}>

                                        <div className={`p-3 rounded-lg ${isDarkMode ? "bg-gray-700" : "bg-white"}`}>
                                            <info.icon size={20} className="text-blue-500" />
                                        </div>

                                        <div>
                                            <div
                                                className={`text-sm ${isDarkMode ? "text-gray-500" : "text-gray-600"}`}>
                                                {info.label}
                                            </div>
                                            <div className="font-medium">
                                                {info.value}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Social Links */}
                        <motion.div
                            variants={itemVariants}>
                            <h3 className="text-xl font-medium mb-6">My Socials</h3>
                            <div className="grid grid-cols-2 gap-4">
                                {SOCIAL_LINKS.map((social, index) => {
                                    if (index < (SOCIAL_LINKS.length - 1)) {
                                        return (
                                        <motion.a
                                            key={social.name}
                                            href={social.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.05, y: -2 }}
                                            whileTap={{ scale: 0.95 }}
                                            className={`flex items-center space-x-3 p-4 rounded-xl border transition-colors ${social.bgcolor} ${social.color}
                                    ${isDarkMode ? "bg-gray-800/50 border-gray-700 hover:border-gray-600"
                                                    : "bg-white/50 border-gray-200 hover:border-gray-300"}`}>

                                            <social.icon size={20} />
                                            <span className="font-medium">{social.name}</span>

                                        </motion.a>)
                                    }
                                })}
                            </div>

                        </motion.div>

                    </motion.div>
                </div>
            </div>
            <SuccessModal showSuccess={showSuccess} setShowSuccess={setShowSuccess} isDarkMode={isDarkMode} />
        </section>
    )
}

export default ContactSection