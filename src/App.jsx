// import React from 'react'
// import { Route,Routes } from 'react-router-dom'
// import Home from './pages/Home'
// import Blog from './pages/Blog'


// const App = () => {
//   return (
//     <div>
//       <Routes>
//       <Route path='/' element ={<Home/>} />
//       <Route path='/blog' element ={<Blog/>} />
//       </Routes>
//     </div>
//   )
// }

// export default App

// import { useState } from "react";
// import Loader from "./components/Loader";
// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Blog from "./pages/Blog";

// export default function App() {
//   const [loading, setLoading] = useState(true);

//   return (
//     <>
//       {loading && <Loader onFinish={() => setLoading(false)} />}
//       {!loading && (
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/blog" element={<Blog />} />
//         </Routes>
//       )}
//     </>
//   );
// }




// import { useState } from "react";
// import Loader from "./components/Loader";
// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import Blog from "./pages/Blog";

// export default function App() {
//   const [loading, setLoading] = useState(true);

//   return (
//     <>
//       {loading && <Loader onFinish={() => setLoading(false)} />}
//       {!loading && (
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/blog" element={<Blog />} />
//         </Routes>
//       )}
//     </>
//   );
// }





import { useState } from "react";
import Loader from "./components/Loader";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Blog from "./pages/Blog";

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <Loader onFinish={() => setLoading(false)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blog />} />
      </Routes>
    </>
  );
}
