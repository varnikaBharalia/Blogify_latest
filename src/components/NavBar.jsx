
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";

// const NavBar = () => {
//   const navigate = useNavigate();
//   const [scrolled, setScrolled] = useState(false);

//   // Track scroll position
//   useEffect(() => {
//     const handleScroll = () => {
//       if (window.scrollY > 50) {
//         setScrolled(true);
//       } else {
//         setScrolled(false);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <div
//       className={`fixed top-0 left-0 w-full flex justify-between items-center py-5 px-6 sm:px-10 xl:px-32 z-50 
//         transition-all duration-500 ease-in-out
//         ${scrolled ? "bg-black/90 text-white shadow-lg" : "bg-transparent text-white"}`}
//     >
//       {/* Logo with Fade Transition */}
//       <div className="relative w-32 sm:w-44 h-12">
//         <AnimatePresence mode="wait">
//           <motion.img
//             key={scrolled ? "dark-logo" : "light-logo"}
//             src={scrolled ? "/logo-dark.png" : "/logo-light.png"}
//             alt="logo"
//             className="absolute w-full h-full object-contain cursor-pointer"
//             onClick={() => navigate("/")}
//             initial={{ opacity: 0, y: -10 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: 10 }}
//             transition={{ duration: 0.5 }}
//           />
//         </AnimatePresence>
//       </div>

//       {/* Animated Text Button */}
//       <motion.button
//         onClick={() => navigate("/admin")}
//         className={`px-10 py-2 rounded-full cursor-pointer text-sm transition-all duration-500 ease-in-out
//           ${scrolled ? "bg-white text-black" : "bg-purple-700 text-amber-50"}`}
//         initial={{ opacity: 0, x: 50 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.6, ease: "easeOut" }}
//       >
//         Login
//       </motion.button>
//     </div>
//   );
// };

// export default NavBar;

// // /****************************** */
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";

// const NavBar = () => {
//   const navigate = useNavigate();
//   const [scrolled, setScrolled] = useState(false);

//   // Track scroll position
//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50);
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <div
//       className={`fixed top-0 left-0 w-full flex justify-between items-center py-5 px-6 sm:px-10 xl:px-32 z-50 
//         transition-all duration-500 ease-in-out
//         ${
//           scrolled
//             ? "bg-black/40 backdrop-blur-md border-b border-white/10 text-white shadow-lg"
//             : "bg-transparent text-white"
//         }`}
//     >
//       {/* Logo with Fade Transition */}
//       <div className="relative w-32 sm:w-44 h-12">
//         <AnimatePresence mode="wait">
//           <motion.img
//             key={scrolled ? "dark-logo" : "light-logo"}
//             src={scrolled ? "/logo-dark.png" : "/logo-light.png"}
//             alt="logo"
//             className="absolute w-full h-full object-contain cursor-pointer"
//             onClick={() => navigate("/")}
//             initial={{ opacity: 0, y: -10 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: 10 }}
//             transition={{ duration: 0.5 }}
//           />
//         </AnimatePresence>
//       </div>

//       {/* Animated Text Button */}
//       <motion.button
//         onClick={() => navigate("/admin")}
//         className={`px-10 py-2 rounded-full cursor-pointer text-sm transition-all duration-500 ease-in-out
//           ${scrolled ? "bg-white text-black" : "bg-purple-700 text-amber-50"}`}
//         initial={{ opacity: 0, x: 50 }}
//         animate={{ opacity: 1, x: 0 }}
//         transition={{ duration: 0.6, ease: "easeOut" }}
//       >
//         Login
//       </motion.button>
//     </div>
//   );
// };

// export default NavBar;


/************************************************* */


import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion} from "framer-motion";

const NavBar = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0 w-full flex justify-between items-center py-5 px-6 sm:px-10 xl:px-32 z-50 
        transition-all duration-500 ease-in-out
        ${scrolled
          ? "bg-black/40 backdrop-blur-md border-b border-white/10 shadow-lg"
          : "bg-transparent"
        }`}
    >
      {/* Logo */}
      <img
        src="/logo-light.png" // keep your png logo here
        alt="logo"
        className="w-32 sm:w-44 h-12 object-contain cursor-pointer"
        onClick={() => navigate("/")}
      />

      {/* Animated Button */}
      {/* <motion.button
        onClick={() => navigate("/admin")}
        className="px-10 py-2 rounded-full cursor-pointer text-sm 
                   bg-purple-700 text-amber-50 transition-all duration-500 ease-in-out
                   hover:scale-105"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        Login
      </motion.button> */}
      {/* Login Button */}
      <button
        onClick={() => navigate("/admin")}
        className="px-10 py-3 rounded-full cursor-pointer text-sm font-medium
             bg-gradient-to-r from-indigo-500 to-purple-600 
             text-white shadow-lg transition hover:scale-105"
      >
        Login
      </button>

    </div>
  );
};

export default NavBar;
