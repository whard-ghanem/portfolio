import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FiGithub } from "react-icons/fi";

const ProjectCard = ({project,index,isDarkMode}) => {

  const cardVariants={
    hidden:{y:20,opacity:0},
    visible:{y:0,opacity:1,transition:{duration:0.2,ease:"linear"}},
  };

  return (
    <motion.div
    variants={cardVariants}
    whileHover={{y:-8,transition:{duration:0.2,ease:"easeOut"}}}
    className="group relative">
        <div className={`rounded-2xl overflow-hidden border backdrop-blur-sm hover:shadow-2xl hover:shadow-blue-500/10
        ${isDarkMode?"bg-gray-900/50 border-gray-800 hover:border-gray-700"
        :"bg-white/80 border-gray-200  hover:border-gray-300"}`}>

            {/* Project Image*/}
            <div className="relative overflow-hidden">
                <img src={project.image} alt={project.title} 
                className="w-full h-48 object-cover transition-all duration-500 group-hover:scale-105"/>

                {/* Featured Badge*/}
                {project.responsive && (
                    <div className="absolute top-4 left-4 z-50">
                        <span className="bg-blue-500 text-white text-xs px-3 py-1 rounded-full font-medium">
                            Responsive
                        </span>
                    </div>
                )}

                {/* Category Badge */}
                <div className="absolute top-4 right-4 z-50">
                    <span className={`text-xs px-3 py-1 rounded-full font-medium backdrop-blur-sm
                    ${isDarkMode?"bg-gray-800/80 text-gray-300":"bg-white/80 text-gray-700"}`}>
                        {project.category}
                    </span>
                </div>

                {/* Hover Overlay with CTA Buttons */}
                <motion.div
                className="absolute hidden lg:flex inset-0 bg-black/65 backdrop-blur-xs opacity-0 group-hover:opacity-100 group-active:opacity-100 duration-300 transition-all items-center justify-center space-x-4">

                    <motion.a
                    href={project.liveUrl}
                    initial={{y:5,opacity:0.9}}
                    whileHover={{y:0,opacity:1,scale:1.05}}
                    whileTap={{y:0,opacity:1,scale:1.05}}
                    className="bg-blue-500 hover:bg-blue-600 border-blue-500 hover:border-blue-600 shadow-md shadow-blue-950/20 border-2 text-white px-4 py-2 rounded-full flex items-center space-x-2 text-sm font-medium transition-colors">
                        <ExternalLink size={16}/>
                        <span>Live Demo</span>
                    </motion.a>

                    <motion.a
                    href={project.githubUrl}
                    initial={{y:5,opacity:0.9}}
                    whileHover={{y:0,opacity:1,scale:1.05}}
                    whileTap={{y:0,opacity:1,scale:1.05}}
                    className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-4 py-2 rounded-full flex items-center space-x-2 text-sm font-medium transition-colors">
                        <FiGithub size={16}/>
                        <span>GitHub</span>
                    </motion.a>

                </motion.div>

            </div>


            {/* Project Content */}
            <div className="p-6">
                <h3 className="text-xl font-medium mb-3 group-hover:text-blue-500 transition-colors">
                    {project.title}
                </h3>

                <p className={`text-sm leading-relaxed mb-3 ${isDarkMode?"text-gray-400":"text-gray-600"}`}>
                    {project.description}
                </p>

                {/* Tech Stack Tags*/}
                <div className="flex flex-wrap gap-2">

                    {project.tags.map((tag,tagIndex)=>(
                        <span
                        key={tagIndex}
                        className={`text-xs px-3 py-1 rounded-full
                        ${isDarkMode?"bg-gray-800 text-gray-300":"bg-gray-100 text-gray-700"}`}>
                            {tag}
                        </span>
                    ))}
                </div>
                <motion.div
                className="lg:hidden flex mt-4 mb-1 duration-300 transition-all items-center justify-between">

                    <motion.a
                    href={project.liveUrl}
                    initial={{y:5,opacity:0.9}}
                    whileHover={{y:0,opacity:1,scale:1.05}}
                    whileTap={{y:0,opacity:1,scale:1.05}}
                    className="w-[48%] bg-blue-500 hover:bg-blue-600 shadow-md shadow-blue-950/20 text-white py-2 rounded-full flex items-center space-x-2 text-sm font-medium transition-colors justify-center">
                        <ExternalLink size={16}/>
                        <span>Live Demo</span>
                    </motion.a>

                    <motion.a
                    href={project.githubUrl}
                    initial={{y:5,opacity:0.9}}
                    whileHover={{y:0,opacity:1,scale:1.05}}
                    whileTap={{y:0,opacity:1,scale:1.05}}
                    className={`w-[48%] py-2 rounded-full flex items-center shadow-md space-x-2 text-sm font-medium transition-colors justify-center
                    ${isDarkMode?"  text-gray-900 bg-white/95 shadow-white/10 hover:bg-white hover:text-gray"
                                :" text-gray-50 bg-black/95 shadow-gray-950/20 hover:bg-black hover:text-white"}`}>
                        <FiGithub size={16}/>
                        <span>GitHub</span>
                    </motion.a>

                </motion.div>
            </div>

        </div>
    </motion.div>
  )
}

export default ProjectCard