

import { useRef } from "react";
import { Link, useNavigate } from "react-router";

function Header() {

  let x1 = useRef();
  let navigate = useNavigate();

  function myfunc() {
    let movieName = x1.current.value.trim();

    if (movieName !== "") {
      navigate("/search/" + movieName);
    }
  }

  return (
    <div className="bg-gray-950 text-white shadow-lg">
      <div className="w-6xl mx-auto grid grid-cols-[25%_75%] items-center p-3">

        <div className="p-3">
          <img
            src="https://www.themoviedb.org/assets/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg"
            className="w-36"
            alt="TMDB Logo"
          />
        </div>

        <div>
          <ul className="flex justify-end items-center gap-6 p-3">

            <li>
              <Link to="/" className="hover:text-yellow-400">
                Home
              </Link>
            </li>

            <li>
              <Link to="/top-rated" className="hover:text-yellow-400">
                Top Rated
              </Link>
            </li>

            <li>
              <Link to="/upcoming" className="hover:text-yellow-400">
                Upcoming
              </Link>
            </li>

            {/* <li className="ps-2 pe-2">
              <Link to="/parent">memo func</Link>

            </li>
             <li className="ps-2 pe-2">
              <Link to="/parent1">usememo</Link>

            </li> */}

            <li className="flex gap-2">
              <input
                ref={x1}
                type="text"
                placeholder="Search movies..."
                className="border border-gray-600 rounded-lg p-2 bg-gray-800 text-white outline-none focus:border-yellow-400"
              />

              <button
                onClick={myfunc}
                className="bg-yellow-500 text-black px-4 py-2 rounded-lg hover:bg-yellow-400"
              >
                Search
              </button>
            </li>

          </ul>
        </div>

      </div>
    </div>
  );
}

export default Header;


// import { useRef } from "react";
// import { Link, useNavigate } from "react-router";
// function Header (){
    
//     let x1= useRef ();
//     let navigate =useNavigate();

//     function myfunc(){
//         let movieName =x1.current.value;
//         if (movieName!=""){
//             navigate("/search/"+movieName) 
//         }
//     }
      
   
//     return(
//         <div className="border p-3 w-6xl mx-auto grid grid-cols-[25%_75%] gap-3">
//            <div className="p-3">
//                 <img src="https://www.themoviedb.org/assets/v4/logos/v2/blue_short-8e7b30f73a4020692ccca9c88bafe5dcb6f8a62a4c6bc55cd9ba82bb2cd95f6c.svg"  />
//            </div>

//            <div>
//             <ul className="flex justify-end p-3">
//                 <li className="ps-2 pe-2" style={{paddingLeft : '5px'}}>
//                     <Link to="/">Home</Link>
//                 </li>
//                 <li ps-2 pe-2 style={{paddingLeft : '7px'}}>
//                     <Link to="/top-rated">Toprated Movie</Link>
//                 </li>
//                 <li ps-2 pe-2 style={{paddingLeft : '7px'}}>
//                     <Link to="/upcoming">Upcoming Movie</Link>
//                 </li>
//                 {/* <li ps-2 pe-2>
//                     <Link to="/comp9">co 9</Link>
//                 </li>
//                 <li ps-2 pe-2>
//                     <Link to="/comp10">co 10</Link>
//                 </li>
//                  <li ps-2 pe-2>
//                     <Link to="/comp11">comp 11</Link>
//                 </li>
//                  <li ps-2 pe-2>
//                     <Link to="/comp12">comp 12</Link>
//                 </li> */}
//                 <li ps-2 pe-2 style={{paddingLeft : '5px'}}>
//                     <input ref={x1} type="text" className="border p-1" />
//                     <button onClick={myfunc} className="border p-1">search</button>
//                 </li>
//             </ul>
//             </div>
//         </div>
//     )
// }
// export default Header;

