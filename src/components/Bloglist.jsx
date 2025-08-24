// import React from 'react'
// import { blogCategories } from "../assets/assets.js";

// const Bloglist = () => {
//   return (
//     <div >
//       <div className='flex justify-center gap-4 sm:gap-8 my-10 relative'>
//       {blogCategories.map((item)=>(
//         <div key={item} className='relative'>
//             <button className='cursor-pointer text-gray-400'>
//                 {item}
//                 <div className=' bg-gradient-to-r from-indigo-700/20 to-purple-500/20 
//                 absolute left-0 right-0 top-0 h-7 -z-1 rounded-full'></div>
//             </button>
//         </div>        
//       ))}
//       </div>
//       <div>
//         {/* --- BLOG CARDS */}
//       </div>
//     </div>
//   )
// }

// export default Bloglist



import React from "react";
import { blogCategories } from "../assets/assets.js";

const Bloglist = () => {
  return (
    // bg-gradient-to-b from-gray-900 via-indigo-900 to-gray-800
    <section className="relative z-10 min-h-screen bg-gray-800 text-white py-16">
      {/* Blog Categories */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-8 mb-10">
        {blogCategories.map((item, index) => (
          <div key={index} className="relative">
            <button
              className="px-6 py-2 rounded-full bg-gradient-to-r from-indigo-700/20 to-purple-500/20  text-white font-medium 
                         shadow-md hover:bg-purple-600 transition duration-300 hover:scale-105"
            >
              {item}
            </button>
          </div>
        ))}
      </div>

      {/* Blog Cards (placeholder) */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 px-6 sm:px-12">
        {/* Example Blog Card */}
        <div className="bg-gray-900 rounded-2xl shadow-lg p-6 hover:scale-105 transition-transform">
          <h3 className="text-xl font-semibold mb-3">Sample Blog Title</h3>
          <p className="text-gray-300 mb-4">
            Short description of the blog content goes here. This is just a
            placeholder.
          </p>
          <button className="text-purple-400 hover:text-purple-300 font-medium">
            Read More →
          </button>
        </div>
        {/* You can map real blog posts here later */}
      </div>
    </section>
  );
};

export default Bloglist;


