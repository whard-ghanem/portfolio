import { motion } from "framer-motion";
import { useState } from "react";

const TextInput = ({isDarkMode,name,value,handleInputChange,textarea,label}) => {
    const [isFocused, setIsFocused] = useState(false);
    const InputComponent =  textarea?"textarea":"input";
  return (
    <div className="relative">
        <InputComponent
        name={name}
        rows={10}
        maxLength={2000}
        id={label}
        type="text"
        className={`w-full px-4 pt-6 pb-2 border rounded-xl transition-all duration-300 outline-none resize-none focus:border-blue-500 placeholder:text-xs
        ${isDarkMode?"bg-gray-800/50 border-gray-700 text-white focus:bg-gray-800/70"
                    :"bg-white/80 border-gray-300 text-gray-900 focus:bg-white"}`}
        value={value}
        onChange={({target})=>handleInputChange(target.value)}
        onFocus={() => setIsFocused(true)}
  onBlur={() => setIsFocused(false)}/>
        <motion.label
  htmlFor={label}
  animate={value || isFocused ? { top:"0.25rem", left:"0.55rem", scale: 0.85,fontWeight:"550" ,color: "#3B82F6" } : { top:"1.125rem", left:"0.75rem", scale: 1,fontWeight:"500", color: isDarkMode ? "#9CA3AF" : "#6B7280" }}
 transition={{type:"linear",duration:0.2}}
 className="absolute left-3 top-4.5 pointer-events-none"
>
  {label}
</motion.label>
    </div>
  );
}

export default TextInput