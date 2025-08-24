import React from 'react';

const Header = () => {

    return (

        <section className="relative w-full h-screen overflow-hidden">

            {/* Background Video */}
            <video
                autoPlay
                loop
                muted
                playsInline
                className="fixed top-0 left-0 w-full h-full object-cover -z-20 "
            >
                <source src="/bgVideo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            {/* Dark Overlay */}
            <div className="fixed top-0 left-0 w-full h-full bg-black/40 z-10"></div>
            {/* try bg-black/30 or bg-black/50 if you want more/less darkness */}

            {/* Content */}
            <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-6">

                {/* Highlight Badge */}
                <div className="inline-flex items-center gap-2 px-5 py-2 mb-6 
                                border border-indigo-400/60 
                                bg-gradient-to-r from-indigo-500/20 to-purple-500/20 
                                text-indigo-300 rounded-full text-sm font-medium">
                    <p>✨ New: AI & Real-time Collaboration Built-In</p>
                </div>

                {/* Heading */}
                <h1 className="text-4xl sm:text-6xl font-bold mb-4 text-white drop-shadow-lg">
                    Welcome to <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Blogify</span>
                </h1>

                {/* Supporting Paragraph */}
                <p className=" text-gray-300 leading-relaxed my-3 sm:my-1 max-w-2xl m-auto max-sm:text-xs ">
                    "AI-powered blogging with real-time collaboration, smart assistance, and effortless publishing."                </p>

                {/* Call to Action Button
                <button className="mt-8 px-6 py-3 rounded-full 
                                   bg-gradient-to-r from-indigo-500 to-purple-600 
                                   text-white font-medium shadow-lg hover:scale-105 transition">
                    Get Started
                </button> */}

                {/* creating search bar */}
                <form className='flex justify-between my-9 max-w-lg max-sm:scale-75 mx-auto border border-gray-300 bg-gray-300 rounded-full overflow-hidden'>
                    <input type="text" placeholder='Search for Blogs' required
                        className='w-full pl-4 outline-none'
                    />
                    <button type='submit' className=' bg-gradient-to-r from-indigo-500 to-purple-600  text-white px-8 py-2 m-1.5 rounded-full hover:scale-105 transition-all cursor-pointer '>Search</button>
                </form>

            </div>
            {/* ✅ New fade to gray */}
            <div className="absolute bottom-0 left-0 w-full h-100 pointer-events-none
                  bg-gradient-to-b from-transparent to-gray-900 z-30"></div>
        </section>
    );
};

export default Header;












































































































// // components/Header.jsx
// import React from "react";

// const Header = () => {
//   return (
//     <section className="relative w-full h-screen overflow-hidden">
//       {/* Background Video */}
//       <video
//         autoPlay
//         loop
//         muted
//         playsInline
//         className="absolute top-0 left-0 w-full h-full object-cover -z-20"
//       >
//         <source src="/bgVideo.mp4" type="video/mp4" />
//         Your browser does not support the video tag.
//       </video>

//       {/* Dark Overlay */}
//       <div className="absolute top-0 left-0 w-full h-full bg-black/40 z-10"></div>

//       {/* Content */}
//       <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-6">
//         {/* Highlight Badge */}
//         <div className="inline-flex items-center gap-2 px-5 py-2 mb-6
//                         border border-indigo-400/60
//                         bg-gradient-to-r from-indigo-500/20 to-purple-500/20
//                         text-indigo-300 rounded-full text-sm font-medium">
//           <p>✨ New: AI feature integrated</p>
//         </div>

//         {/* Heading */}
//         <h1 className="text-4xl sm:text-6xl font-bold mb-4 text-white drop-shadow-lg">
//           Welcome to <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Blogify</span>
//         </h1>

//         {/* Supporting Paragraph */}
//         <p className="text-base sm:text-lg max-w-2xl text-gray-300 leading-relaxed">
//           AI-powered blogging platform with seamless integration and new features.
//         </p>

//         {/* Call to Action Button */}
//         <button className="mt-8 px-6 py-3 rounded-full
//                            bg-gradient-to-r from-indigo-500 to-purple-600
//                            text-white font-medium shadow-lg hover:scale-105 transition">
//           Get Started
//         </button>
//       </div>
//     </section>
//   );
// };

// export default Header;
