import React from "react";

import { lazy, Suspense } from "react";


import { Link } from "react-router-dom";
import SplitText from "./textCenterOfHeader";
import FluidButton from "@/components/lightswind/fluid-button";
import { MagneticButton } from "@/components/lightswind/magnetic-button";

  const FloatingLines = lazy(() => import("./headerbg"));
// import { Magnet } from "lucide-react";
function Header() {

  return (
    <>
    <header className="header">
      
      <Suspense fallback={null}>
         <FloatingLines />
      </Suspense>
     

      <nav className="navbar">
       

        <ul className="menu">
               <li><Link to={"/"}>خانه</Link></li> 
       <li><Link to={"/doreha"}>محصولات ما </Link></li> 
       <li><Link to={"/call"}>تماس با ما</Link></li> 
        <li><Link to={"/about"}>درباره ما </Link></li>
  
        </ul>
         <h1>لوگو</h1>
      </nav>
      <div className="titr">
     <h1> <SplitText text="به سایت درفش تیم خوش امدید"   /></h1>
     <h1> <SplitText text="آینده را با کدنویسی می‌سازیم"  /></h1>


  <div className="btns1">
      <FluidButton variant="emerald" size="lg" className="fluid-button">
   
      <span>نمونه سایت </span>
    </FluidButton>
   


    <MagneticButton variant="outline" size="lg" className="fluid-button2">
      درباره ما بدانید
    </MagneticButton>
  </div>



    </div>
    </header>
    </>
    
  );
}

export default Header;