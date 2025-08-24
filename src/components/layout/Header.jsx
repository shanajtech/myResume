
// import React, { useState } from 'react'
// import Container from '../Container'
// import Flex from '../Flex'
// import { FaGithub } from "react-icons/fa";
// import { FaLinkedin } from "react-icons/fa6";
// import Span from '../Span';
// import { Link as ScrollLink } from 'react-scroll';
// import { IoMdMenu, IoMdClose } from "react-icons/io";

// const Header = () => {
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <div className="py-2 sm:py-3 bg-headerM/50 backdrop-blur-sm text-white fixed top-0 left-0 w-full z-50 overflow-hidden">
//       <Container>
//         <Flex className="items-center justify-between gap-2 sm:gap-4 flex-wrap">
          
//           {/* Logo */}
//           <Span className="font-bold text-[16px] sm:text-[18px] md:text-[20px]" text={"SHANAJ #AKTER#"} />

//           {/* Desktop Menu */}
//           <ul className="hidden md:flex gap-6">
//             <li className="cursor-pointer hover:text-hoverM text-[14px] lg:text-[18px] font-openS">
//               Home
//             </li>
//             <li className="cursor-pointer hover:text-hoverM text-[14px] lg:text-[18px] font-openS">
//               <ScrollLink to="about" smooth={true} duration={900}>About</ScrollLink>
//             </li>
//             <li className="cursor-pointer hover:text-hoverM text-[14px] lg:text-[18px] font-openS">
//               <ScrollLink to="services" smooth={true} duration={900}>Services</ScrollLink>
//             </li>
//             <li className="cursor-pointer hover:text-hoverM text-[14px] lg:text-[18px] font-openS">
//               <ScrollLink to="contact" smooth={true} duration={900}>Contact</ScrollLink>
//             </li>
//           </ul>

//           {/* Icons + Mobile Button */}
//           <div className="flex gap-2 sm:gap-4 items-center">
//             <a href="https://github.com/shanajj3399"><FaGithub className="text-[18px] sm:text-[20px] hover:text-hoverM" /></a>
//             <a href="https://www.linkedin.com/in/shanaj-akter-6036a9379/"><FaLinkedin className="text-[18px] sm:text-[20px] hover:text-hoverM" /></a>

//             {/* Mobile Menu Button */}
//             <button
//               className="md:hidden text-[22px] sm:text-[26px]"
//               onClick={() => setMenuOpen(!menuOpen)}
//             >
//               {menuOpen ? <IoMdClose /> : <IoMdMenu />}
//             </button>
//           </div>
//         </Flex>
//       </Container>

//       {/* Mobile Menu */}
//       {menuOpen && (
//         <div className="md:hidden bg-headerM/95 text-center py-4">
//           <ul className="flex flex-col gap-3 sm:gap-4">
//             <li className="hover:text-hoverM text-[14px]">Home</li>
//             <li className="hover:text-hoverM text-[14px]">
//               <ScrollLink to="about" smooth={true} duration={900} onClick={() => setMenuOpen(false)}>About</ScrollLink>
//             </li>
//             <li className="hover:text-hoverM text-[14px]">
//               <ScrollLink to="services" smooth={true} duration={900} onClick={() => setMenuOpen(false)}>Services</ScrollLink>
//             </li>
//             <li className="hover:text-hoverM text-[14px]">
//               <ScrollLink to="contact" smooth={true} duration={900} onClick={() => setMenuOpen(false)}>Contact</ScrollLink>
//             </li>
//           </ul>
//         </div>
//       )}
//     </div>
//   )
// }

// export default Header

// import React from 'react'
// import { useState } from "react";
// import { FaBarsStaggered, FaXmark } from "react-icons/fa6";
// import { FaGithub } from "react-icons/fa";
// import { FaLinkedin } from "react-icons/fa6";

// function Header(){
//    const [isOpen, setIsOpen] = useState(false);
//     const onToggleMenu = () => {
//     setIsOpen(!isOpen);
//   };
//   return (

//  <>
//       <div className="bg-headerM pt-[20px] pb-[20px]">
//         <div className="flex items-center justify-between w-[92%] mx-auto">
//           {/* logo */}
//           <div>
//          <h3 className='text-white text-[26px] font-bold font-openS'>SHANAJ<span className='text-hoverM'>AKTER</span></h3>
//           </div>
//           {/* logo */}

//           {/* menu */}
//           <div
//             className={`nav-links md:static absolute z-50 bg-headerM  md:min-h-fit min-h-[60vh] left-0 md:w-auto w-full flex items-center px-5 transition-all duration-500 ease-in 
//               ${isOpen ? "top-[72px]" : "top-[-100%]"} `}
//           >
//           <ul className="flex md:flex-row flex-col md:items-center md:gap-[4vw] gap-8 text-white">
//               <li>
//                 <a className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium" href="#">
//                   Home
//                 </a>
//               </li>
//               <li>
//                 <a className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium" href="#">
//                   About
//                 </a>
//               </li>
//               <li>
//                 <a className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium" href="#">
//                   Service
//                 </a>
//               </li>
//               <li>
//                 <a className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium" href="#">
//                   Contact
//                 </a>
//               </li>
//             </ul>
//           </div>
//           {/* menu */}

//           {/* button */}
//           <div className="flex items-center gap-6">
//           <FaGithub className='text-[20px] text-white hover:text-hoverM'/>
//           <FaLinkedin className='text-[20px] text-white hover:text-hoverM'/>
//             {/* toggle icon */}
//             <div className="text-3xl cursor-pointer md:hidden text-white" onClick={onToggleMenu}>
//               {isOpen ? <FaXmark /> : <FaBarsStaggered />}
//             </div>
//           </div>
//           {/* button */}
//         </div>
//       </div>
//     </>

//   )
// }

// export default Header
// import React, { useState } from "react";
// import { FaBarsStaggered, FaXmark } from "react-icons/fa6";
// import { FaGithub } from "react-icons/fa";
// import { FaLinkedin } from "react-icons/fa6";

// function Header() {
//   const [isOpen, setIsOpen] = useState(false);

//   // 🔹 toggle function
//   const onToggleMenu = () => {
//     setIsOpen(!isOpen);
//   };

//   return (
//     <>
//       {/* 🔹 Header wrapper */}
//       <div className="bg-headerM pt-[20px] pb-[20px]">
//         <div className="flex items-center justify-between w-[92%] mx-auto">
//           {/* 🔹 Logo */}
//           <div>
//             <h3 className="text-white text-[26px] font-bold font-openS">
//               SHANAJ
//               <span className="text-hoverM">AKTER</span>
//             </h3>
//           </div>

//           {/* 🔹 Desktop menu (hidden on mobile) */}
//           <nav className="hidden md:block">
//             <ul className="flex gap-[4vw] text-white">
//               <li>
//                 <a
//                   className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium"
//                   href="#"
//                 >
//                   Home
//                 </a>
//               </li>
//               <li>
//                 <a
//                   className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium"
//                   href="#"
//                 >
//                   About
//                 </a>
//               </li>
//               <li>
//                 <a
//                   className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium"
//                   href="#"
//                 >
//                   Service
//                 </a>
//               </li>
//               <li>
//                 <a
//                   className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium"
//                   href="#"
//                 >
//                   Contact
//                 </a>
//               </li>
//             </ul>
//           </nav>

//           {/* 🔹 Right side icons + mobile toggle */}
//           <div className="flex items-center gap-6">
//             <FaGithub className="text-[20px] text-white hover:text-hoverM" />
//             <FaLinkedin className="text-[20px] text-white hover:text-hoverM" />

//             {/* 🔹 Mobile toggle button */}
//             <div
//               className="text-3xl cursor-pointer md:hidden text-white"
//               onClick={onToggleMenu}
//             >
//               {isOpen ? <FaXmark /> : <FaBarsStaggered />}
//             </div>
//           </div>
//         </div>

//         {/* 🔹 Mobile menu (pushes content down) */}
//         <div
//           className={`md:hidden overflow-hidden transition-[max-height] duration-500 ease-in-out bg-headerM
//           ${isOpen ? "max-h-[60vh] py-4" : "max-h-0"} `}
//         >
//           <ul className="flex flex-col items-center gap-8 text-white">
//             <li>
//               <a
//                 className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium"
//                 href="#"
//                 onClick={() => setIsOpen(false)} // 🔹 menu close on click
//               >
//                 Home
//               </a>
//             </li>
//             <li>
//               <a
//                 className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium"
//                 href="#"
//                 onClick={() => setIsOpen(false)}
//               >
//                 About
//               </a>
//             </li>
//             <li>
//               <a
//                 className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium"
//                 href="#"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Service
//               </a>
//             </li>
//             <li>
//               <a
//                 className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium"
//                 href="#"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Contact
//               </a>
//             </li>
//           </ul>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Header;





import React, { useState } from "react";
import { FaBarsStaggered, FaXmark } from "react-icons/fa6";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  // 🔹 toggle function
  const onToggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* 🔹 Header wrapper */}
      <div className="bg-headerM pt-[20px] pb-[20px] sticky top-0 z-50">
        <div className="flex items-center justify-between w-[92%] mx-auto">
          {/* 🔹 Logo */}
          <div>
            <h3 className="text-white text-[26px] font-bold font-openS">
              SHANAJ
              <span className="text-hoverM">AKTER</span>
            </h3>
          </div>

          {/* 🔹 Desktop menu (hidden on mobile) */}
          <nav className="hidden md:block">
            <ul className="flex gap-[4vw] text-white">
              <li>
                <a
                  className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium"
                  href="#home"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium"
                  href="#about"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium"
                  href="#services"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium"
                  href="#contact"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* 🔹 Right side icons + mobile toggle */}
          <div className="flex items-center gap-6">
            <a
              href="https://github.com/shanajtech"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="text-[20px] text-white hover:text-hoverM" />
            </a>
            <a
              href="https://www.linkedin.com/in/shanajtech/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="text-[20px] text-white hover:text-hoverM" />
            </a>

            {/* 🔹 Mobile toggle button */}
            <div
              className="text-3xl cursor-pointer md:hidden text-white"
              onClick={onToggleMenu}
            >
              {isOpen ? <FaXmark /> : <FaBarsStaggered />}
            </div>
          </div>
        </div>

        {/* 🔹 Mobile menu (pushes content down) */}
        <div
          className={`md:hidden overflow-hidden transition-[max-height] duration-500 ease-in-out bg-headerM
          ${isOpen ? "max-h-[60vh] py-4" : "max-h-0"} `}
        >
          <ul className="flex flex-col items-center gap-8 text-white">
            <li>
              <a
                className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium"
                href="#home"
                onClick={() => setIsOpen(false)}
              >
                Home
              </a>
            </li>
            <li>
              <a
                className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium"
                href="#about"
                onClick={() => setIsOpen(false)}
              >
                About
              </a>
            </li>
            <li>
              <a
                className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium"
                href="#services"
                onClick={() => setIsOpen(false)}
              >
                Services
              </a>
            </li>
            <li>
              <a
                className="hover:text-hoverM cursor-pointer text-[18px] font-openS font-medium"
                href="#contact"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}

export default Header;














