// import { motion } from "framer-motion";

// export default function Loader() {
//   return (
//     <motion.div
//       className="fixed inset-0 bg-black flex items-center justify-center z-[9999]"
//       initial={{ opacity: 1 }}
//       animate={{ opacity: 0 }}
//       transition={{ delay: 2, duration: 0.8, ease: "easeInOut" }}
//     >
//       <motion.img
//         src="/logo.png"   // ✅ logo from public folder
//         alt="Logo"
//         initial={{ scale: 0, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         transition={{ duration: 1.2, ease: "easeOut" }}
//         className="w-40 h-40 object-contain"
//       />
//     </motion.div>
//   );
// }

// import { motion } from "framer-motion";
// import { useEffect, useState } from "react";

// export default function Loader({ onFinish }) {
//   const [done, setDone] = useState(false);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setDone(true);
//       if (onFinish) onFinish();
//     }, 2000); // ⏳ 2s animation
//     return () => clearTimeout(timer);
//   }, [onFinish]);

//   if (done) return null; // remove loader after animation

//   return (
//     <div className="fixed inset-0 bg-black flex items-center justify-center z-[9999]">
//       <motion.img
//         src="/logo.png"   // ✅ put your logo in public/logo.png
//         alt="Logo"
//         initial={{ scale: 0, opacity: 1 }}
//         animate={{ scale: 5, opacity: 0 }}
//         transition={{ duration: 2, ease: "easeInOut" }}
//         className="w-40 h-40 object-contain"
//       />
//     </div>
//   );
// }




// import { motion } from "framer-motion";
// import { useEffect, useState } from "react";

// export default function Loader({ onFinish }) {
//   const [isVisible, setIsVisible] = useState(true);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setIsVisible(false);   // remove loader
//       if (onFinish) onFinish();
//     }, 2800); // slightly longer than animations
//     return () => clearTimeout(timer);
//   }, [onFinish]);

//   if (!isVisible) return null; // unmount completely ✅

//   return (
//     <motion.div
//       initial={{ opacity: 1 }}
//       animate={{ opacity: 0 }}
//       transition={{ delay: 2, duration: 0.8, ease: "easeInOut" }}
//       className="fixed inset-0 bg-black flex items-center justify-center z-[9999]"
//     >
//       <motion.img
//         src="/logo-light.png"
//         alt="Logo"
//         initial={{ scale: 0, opacity: 1 }}
//         animate={{ scale: 5, opacity: 0 }}
//         transition={{ duration: 2, ease: "easeInOut" }}
//         className="w-40 h-40 object-contain"
//       />
//     </motion.div>
//   );
// }


// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function Loader({ onFinish }) {
    const [done, setDone] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDone(true); // tell parent it's finished
            if (onFinish) onFinish();
        }, 2800);
        return () => clearTimeout(timer);
    }, [onFinish]);

    if (done) return null;

    return (
        <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ delay: 1.8, duration: 1, ease: "easeInOut" }}
            className="fixed inset-0 flex items-center justify-center z-[9999] 
             bg-[radial-gradient(circle_at_center,#1C1B1E,#3B3A3E,#6C6868)]"
        >
            <motion.img
                src="/logo-light.png"
                alt="Logo"
                initial={{ scale: 0, opacity: 1 }}
                animate={{ scale: 5, opacity: 0 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="w-40 h-40 object-contain"
            />
        </motion.div>
    );
}


