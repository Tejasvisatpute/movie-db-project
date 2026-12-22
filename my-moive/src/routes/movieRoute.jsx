import { BrowserRouter, Routes, Route } from "react-router";
import Toprated from "../components/Toprated";
import Upcoming from "../components/Upcoming";
import App from "../components/App";
import Searchmovie from "../components/Searchmovie";
import Home from "../components/Home";
import Singlemovie from "../components/Singlemovie"
import Pagenotfound from "../components/Pagenotfound";
import Comp1 from "../components/Comp1"
import Comp2 from "../components/Comp2";
import Comp3 from "../components/Comp3";
import Comp4 from "../components/Comp4";
import Comp6 from "../components/Comp6";
import Comp7 from "../components/Comp7";
import Comp8 from "../components/Comp8";
import Comp9 from "../components/Comp9";
import Comp10 from "../components/Comp10";
import Comp11 from "../components/Comp11";
import Comp12 from "../components/Comp12";
import Comp5 from "../components/Comp5";
import Comp19 from "../components/Comp19";
import Parent from "../components/Parent";
import Parent1 from "../components/Parent1";




const movieRoute = (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />}>
        <Route path="" element={<Home />} />
        <Route path="/top-rated" element={<Toprated />} />
        <Route path="/upcoming" element={<Upcoming />} />
        <Route path="/single-movie/:movieid" element={<Singlemovie />} />



             {/* "/search/"movieName */}
             {/* //http:localhost:5173/search/test */}
        <Route path="/search/:movieNameUser" element={<Searchmovie />} />
         <Route path="/Comp1" element={<Comp1 p1="100" p2="200" p3="Hello" />} />
        {/* <Route path="comp2" element={<Comp2 />} />
        <Route path="comp3" element={<Comp3 />} />
        <Route path="comp4" element={<Comp4/>} />
        <Route path="comp6" element={<Comp6/>} />
        <Route path="comp7" element={<Comp7/>} />
        <Route path="comp8" element={<Comp8/>} />
        <Route path="comp9" element={<Comp9/>} />
        <Route path="comp10" element={<Comp10/>} />
        <Route path="comp11" element={<Comp11/>} />
        <Route path="comp12" element={<Comp12/>} />
        <Route path="comp19" element={<Comp19/>} /> 
        <Route path="parent" element={<Parent/>} /> 
        <Route path="parent1" element={<Parent1/>} /> 



        
        
         <Route path="comp5" element={<Comp5/>} /> */}







        <Route path="*" element={<Pagenotfound />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default movieRoute;
