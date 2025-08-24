
// import React from "react";
// import Container from "./components/Container";
// import Flex from "./components/Flex";
// import Image from "./components/Image";
// import about from "../src/assets/aboutcer.png";
// import {
//   FaHtml5, FaCss3Alt, FaBootstrap, FaReact, FaNodeJs, FaGithub, FaGit, FaCodepen
// } from "react-icons/fa6";
// import { SiJquery, SiWebpack, SiDaisyui, SiAdobephotoshop } from "react-icons/si";
// import { RiTailwindCssFill, RiNextjsLine, RiNpmjsFill } from "react-icons/ri";
// import { IoLogoJavascript } from "react-icons/io";
// import { GiServerRack } from "react-icons/gi";
// import { VscVscode } from "react-icons/vsc";
// import { MdOutlineTerminal } from "react-icons/md";
// import { TbBrandRedux } from "react-icons/tb";
// import { AiOutlineAntDesign } from "react-icons/ai";
// import { FiTrello, FiFigma } from "react-icons/fi";
// import { BiLogoNetlify } from "react-icons/bi";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Slider from "react-slick";

// const About = () => {
//   // base settings
//   const settingsBase = {
//     dots: false,
//     infinite: true,
//     slidesToShow: 7,
//     slidesToScroll: 1,
//     autoplay: true,
//     speed: 6000,
//     autoplaySpeed: 0,
//     cssEase: "linear",
//     arrows: false,
//     centerMode: false,
//     variableWidth: false,
//     pauseOnHover: false,
//     swipeToSlide: true,
//     // responsive: [
//     //   { breakpoint: 1280, settings: { slidesToShow: 5 } },
//     //   { breakpoint: 1024, settings: { slidesToShow: 4 } },
//     //   { breakpoint: 768,  settings: { slidesToShow: 3 } },
//     //   { breakpoint: 480,  settings: { slidesToShow: 2 } },
//     // ],
//   };

//   const settingsRight = { ...settingsBase, rtl: false }; // right→left (default)
//   const settingsLeft  = { ...settingsBase, rtl: true  }; // left→right

//   const skills = [
//     { icon: <FaHtml5 className='text-[20px] text-html' />, name: 'HTML' },
//     { icon: <FaCss3Alt className='text-[20px] text-CSS' />, name: 'CSS' },
//     { icon: <FaBootstrap className='text-[20px] text-boots' />, name: 'Bootstrap' },
//     { icon: <SiJquery className='text-[20px] text-jqery' />, name: 'jQuery' },
//     { icon: <RiTailwindCssFill className='text-[20px] text-tailw' />, name: 'TailwindCSS' },
//     { icon: <IoLogoJavascript className='text-[20px] text-java' />, name: 'JavaScript' },
//     { icon: <FaReact className='text-[20px] text-react' />, name: 'ReactJS' },
//     { icon: <FaNodeJs className='text-[20px] text-node' />, name: 'NodeJS' },
//     { icon: <RiNextjsLine className='text-[20px]' />, name: 'Next JS' },
//     { icon: <GiServerRack className='text-[20px] text-api' />, name: 'API' },
//     { icon: <VscVscode className='text-[20px] text-vs' />, name: 'VSCode' },
//     { icon: <FaGithub className='text-[20px]' />, name: 'GitHub' },
//     { icon: <MdOutlineTerminal className='text-[20px] text-ter' />, name: 'Terminal' },
//     { icon: <TbBrandRedux className='text-[20px] text-redux' />, name: 'Redux' },
//     { icon: <FaGit className='text-[20px] text-git' />, name: 'Git' },
//     { icon: <AiOutlineAntDesign className='text-[20px] text-antd' />, name: 'AntDesign' },
//     { icon: <FaCodepen className='text-[20px]' />, name: 'CodePen' },
//     { icon: <FiTrello className='text-[20px] text-trello' />, name: 'Trello' },
//     { icon: <BiLogoNetlify className='text-[20px] text-netli' />, name: 'Netlify' },
//     { icon: <SiDaisyui className='text-[20px] text-daisy' />, name: 'DaisyUI' },
//     { icon: <SiWebpack className='text-[20px] text-web' />, name: 'Webpack' },
//     { icon: <RiNpmjsFill className='text-[20px] text-npm' />, name: 'NPM' },
//     { icon: <FiFigma className='text-[20px]' />, name: 'Figma' },
//     { icon: <SiAdobephotoshop className='text-[20px] text-PH' />, name: 'Photoshop' },
//   ];

//   return (
//  <section id="about">
//     <div className="bg-aboutback py-9">
//       <Container>
//         {/* heading */}
//         <Flex>
//           <div className="relative m-auto">
//             <div className="font-bold text-[132px] sm:text-[104px] text-white/10">
//               <h3>ABOUT ME</h3>
//             </div>
//             <div className="absolute top-[80px] sm:top-[60px] left-[195px] sm:left-[140px] text-[38px] font-openS font-bold text-white">
//               <h3>Behind The Code</h3>
//             </div>
//           </div>
//         </Flex>

//         {/* about text */}
//         <div className="flex justify-between">
//           <div className="w-[70%] lg:text-center md:ml-[20px] sm:ml-[20px]">
//             <h3 className='font-bold text-[28px] lg:text-[24px] sm:text-[18px] md:text-[20px] text-white font-openS pt-5'>
//               Hi, I’m <span className='text-[28px] md:text-[24px] sm:text-[20px] text-hoverM text-shadow-2xs text-shadow-white '>SHANAJ AKTER</span> – Frontend Developer
//             </h3>
//             <p className='text-[18px] lg:text-[14px]  sm:text-[14px] md:text-[14px] font-openS font-normal text-aboutP pt-5 leading-8'>
//          I trained at South Asia’s top IT institute and have successfully completed over 500 live projects during my training. These projects were built to simulate real-world client requirements, helping me master turning simple templates into modern, responsive user interfaces with clean, optimized code.
//             </p>
//             <p className='text-[18px] lg:text-[14px] sm:text-[14px] md:text-[14px] font-openS font-normal text-aboutP pt-5 leading-8'>
//         I ensure smooth performance across all devices and focus on delivering high-quality, budget-friendly solutions on time — preparing myself to help businesses grow with a professional online presence.
//             </p>
//           </div>
//           <div className="w-[200px] h-[200px] rounded-[100%] shadow-fuchsia-200 shadow-xl overflow-hidden lg:mr-[20px] md:mr-[20px] sm:mr-[20px] mt-11 sm:mt-14">
//             <Image imgSrc={about} className={"w-full sm:w-full"} />
//           </div>
//         </div>






//         {/* skills sliders */}
//         <div className="mt-5 mb-[40px]">
//  <Flex>
//           <div className="relative m-auto">
//             <div className="font-bold text-[132px] sm:text-[80px] text-white/10">
//               <h3>WHAT I USE</h3>
//             </div>
        
//             <div className="absolute top-[90px] left-[280px] text-[38px] font-openS font-bold text-white">
//               {/* <h3>My Skills</h3> */}
//             </div>
      
//           </div>
//         </Flex>
//           <h3 className='text-[28px] font-openS font-bold text-white pb-4'></h3>

//           {/* 1st row — right→left */}
//           <Slider key="row1" {...settingsRight}>
//             {skills.map((skill, index) => (
//               <div key={index} className="flex justify-center px-2">
//                 <div className="py-[5px] px-[20px] bg-hoverM/20 flex items-center gap-x-2 rounded-[5px] shadow-xl">
//                   {skill.icon}
//                   <p className='text-[8px]  text-white font-normal font-openS '>{skill.name}</p>
//                 </div>
//               </div>
//             ))}
//           </Slider>

//           {/* 2nd row — left→right (force with dir="rtl") */}
//           <div className="mt-[20px]" dir="rtl">
//             <Slider key="row2" {...settingsLeft}>
//               {skills.map((skill, index) => (
//                 <div key={index} className="flex justify-center px-2">
//                   <div className="py-[5px] px-[20px] bg-hoverM/20 flex items-center gap-x-2 rounded-[5px] shadow-xl">
//                 <div className="">
//                       {skill.icon}
//                 </div>
//                     <p className='text-[8px]  text-white font-normal font-openS'>{skill.name}</p>
//                   </div>
//                 </div>
//               ))}
//             </Slider>
//           </div>

//           {/* 3rd row — right→left */}
//           <div className="mt-[20px]">
//             <Slider key="row3" {...settingsRight}>
//               {skills.map((skill, index) => (
//                 <div key={index} className="flex justify-center px-2">
//                   <div className="py-[5px] px-[20px] bg-hoverM/20 flex items-center gap-x-2 rounded-[5px] shadow-xl">
//                     {skill.icon}
//                     <p className='text-[8px]  text-white font-normal font-openS'>{skill.name}</p>
//                   </div>
//                 </div>
//               ))}
//             </Slider>
//           </div>
//         </div>
//       </Container>
//     </div>
// </section>
//   );
// };

// export default About;


{/* <section id="about" className="h-screen scroll-mt-20">...</section> */}





// import React from "react";
// import Container from "./components/Container";
// import Flex from "./components/Flex";
// import Image from "./components/Image";
// import about from "../src/assets/aboutcer.png";
// import {
//   FaHtml5, FaCss3Alt, FaBootstrap, FaReact, FaNodeJs, FaGithub, FaGit, FaCodepen
// } from "react-icons/fa6";
// import { SiJquery, SiWebpack, SiDaisyui, SiAdobephotoshop } from "react-icons/si";
// import { RiTailwindCssFill, RiNextjsLine, RiNpmjsFill } from "react-icons/ri";
// import { IoLogoJavascript } from "react-icons/io";
// import { GiServerRack } from "react-icons/gi";
// import { VscVscode } from "react-icons/vsc";
// import { MdOutlineTerminal } from "react-icons/md";
// import { TbBrandRedux } from "react-icons/tb";
// import { AiOutlineAntDesign } from "react-icons/ai";
// import { FiTrello, FiFigma } from "react-icons/fi";
// import { BiLogoNetlify } from "react-icons/bi";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Slider from "react-slick";

// const About = () => {
//   // base settings
//   const settingsBase = {
//     dots: false,
//     infinite: true,
//     slidesToShow: 6,
//     slidesToScroll: 1,
//     autoplay: true,
//     speed: 6000,
//     autoplaySpeed: 0,
//     cssEase: "linear",
//     arrows: false,
//     pauseOnHover: false,
//     swipeToSlide: true,
//     responsive: [
//       { breakpoint: 1280, settings: { slidesToShow: 5 } },
//       { breakpoint: 1024, settings: { slidesToShow: 4 } },
//       { breakpoint: 768,  settings: { slidesToShow: 3 } },
//       { breakpoint: 480,  settings: { slidesToShow: 2 } },
//     ],
//   };

//   const settingsRight = { ...settingsBase, rtl: false }; 
//   const settingsLeft  = { ...settingsBase, rtl: true  };

//   const skills = [
//     { icon: <FaHtml5 className='text-[20px] text-html' />, name: 'HTML' },
//     { icon: <FaCss3Alt className='text-[20px] text-CSS' />, name: 'CSS' },
//     { icon: <FaBootstrap className='text-[20px] text-boots' />, name: 'Bootstrap' },
//     { icon: <SiJquery className='text-[20px] text-jqery' />, name: 'jQuery' },
//     { icon: <RiTailwindCssFill className='text-[20px] text-tailw' />, name: 'TailwindCSS' },
//     { icon: <IoLogoJavascript className='text-[20px] text-java' />, name: 'JavaScript' },
//     { icon: <FaReact className='text-[20px] text-react' />, name: 'ReactJS' },
//     { icon: <FaNodeJs className='text-[20px] text-node' />, name: 'NodeJS' },
//     { icon: <RiNextjsLine className='text-[20px]' />, name: 'Next JS' },
//     { icon: <GiServerRack className='text-[20px] text-api' />, name: 'API' },
//     { icon: <VscVscode className='text-[20px] text-vs' />, name: 'VSCode' },
//     { icon: <FaGithub className='text-[20px]' />, name: 'GitHub' },
//     { icon: <MdOutlineTerminal className='text-[20px] text-ter' />, name: 'Terminal' },
//     { icon: <TbBrandRedux className='text-[20px] text-redux' />, name: 'Redux' },
//     { icon: <FaGit className='text-[20px] text-git' />, name: 'Git' },
//     { icon: <AiOutlineAntDesign className='text-[20px] text-antd' />, name: 'AntDesign' },
//     { icon: <FaCodepen className='text-[20px]' />, name: 'CodePen' },
//     { icon: <FiTrello className='text-[20px] text-trello' />, name: 'Trello' },
//     { icon: <BiLogoNetlify className='text-[20px] text-netli' />, name: 'Netlify' },
//     { icon: <SiDaisyui className='text-[20px] text-daisy' />, name: 'DaisyUI' },
//     { icon: <SiWebpack className='text-[20px] text-web' />, name: 'Webpack' },
//     { icon: <RiNpmjsFill className='text-[20px] text-npm' />, name: 'NPM' },
//     { icon: <FiFigma className='text-[20px]' />, name: 'Figma' },
//     { icon: <SiAdobephotoshop className='text-[20px] text-PH' />, name: 'Photoshop' },
//   ];

//   return (
//     <section id="about">
//       <div className="bg-aboutback py-12">
//         <Container>
//           {/* heading */}
//           <Flex>
//             <div className="relative m-auto text-center">
//               <h3 className="font-bold text-[64px] sm:text-[80px] md:text-[104px] lg:text-[132px] text-white/10 leading-none">
//                 ABOUT ME
//               </h3>
//             </div>
//           </Flex>

//           {/* about text + image */}
//           <div className="grid md:grid-cols-2 gap-6 mt-8 items-center">
//             <div className="text-center md:text-left">
//               <h3 className="font-bold text-[20px] sm:text-[22px] md:text-[24px] lg:text-[24px] text-white font-openS">
//                 Hi, I’m <span className="text-hoverM">SHANAJ AKTER</span> – Frontend Developer
//               </h3>
//               <p className="text-[14px] sm:text-[14px] md:text-[16px] lg:text-[18px] font-openS text-aboutP pt-4 leading-7">
//                 I trained at South Asia’s top IT institute and have successfully completed over 20+ live projects during my training. These projects were built to simulate real-world client requirements, helping me master turning simple templates into modern, responsive user interfaces with clean, optimized code.
//               </p>
//               <p className="text-[14px] sm:text-[14px] md:text-[16px] lg:text-[18px] font-openS text-aboutP pt-4 leading-7">
//                 I ensure smooth performance across all devices and focus on delivering high-quality, budget-friendly solutions on time — preparing myself to help businesses grow with a professional online presence.
//               </p>
//             </div>
//             <div className="flex justify-center md:justify-end">
//               <div className="w-[160px] h-[160px] sm:w-[180px] sm:h-[180px] md:w-[200px] md:h-[200px] rounded-full shadow-fuchsia-200 shadow-xl overflow-hidden">
//                 <Image imgSrc={about} className="w-full h-full object-cover" />
//               </div>
//             </div>
//           </div>

//           {/* skills sliders */}
//           <div className="mt-10">
//             <Flex>
//               <div className="relative m-auto text-center">
//                 <h3 className="font-bold text-[64px] sm:text-[80px] md:text-[104px] lg:text-[132px] text-white/10 leading-none">
//                   WHAT I USE
//                 </h3>
//               </div>
//             </Flex>

//             {/* 1st row */}
//             <Slider key="row1" {...settingsRight}>
//               {skills.map((skill, index) => (
//                 <div key={index} className="flex justify-center px-2">
//                   <div className="py-[5px] px-[16px] bg-hoverM/20 flex items-center gap-x-2 rounded-[5px] shadow-md">
//                     {skill.icon}
//                     <p className="text-[10px] text-white font-openS">{skill.name}</p>
//                   </div>
//                 </div>
//               ))}
//             </Slider>

//             {/* 2nd row */}
//             <div className="mt-4" dir="rtl">
//               <Slider key="row2" {...settingsLeft}>
//                 {skills.map((skill, index) => (
//                   <div key={index} className="flex justify-center px-2">
//                     <div className="py-[5px] px-[16px] bg-hoverM/20 flex items-center gap-x-2 rounded-[5px] shadow-md">
//                       {skill.icon}
//                       <p className="text-[10px] text-white font-openS">{skill.name}</p>
//                     </div>
//                   </div>
//                 ))}
//               </Slider>
//             </div>

//             {/* 3rd row */}
//             <div className="mt-4">
//               <Slider key="row3" {...settingsRight}>
//                 {skills.map((skill, index) => (
//                   <div key={index} className="flex justify-center px-2">
//                     <div className="py-[5px] px-[16px] bg-hoverM/20 flex items-center gap-x-2 rounded-[5px] shadow-md">
//                       {skill.icon}
//                       <p className="text-[10px] text-white font-openS">{skill.name}</p>
//                     </div>
//                   </div>
//                 ))}
//               </Slider>
//             </div>
//           </div>
//         </Container>
//       </div>
//     </section>
//   );
// };

// export default About;






import React from "react";
import Container from "./components/Container";
import Flex from "./components/Flex";
import Image from "./components/Image";
import about from "../src/assets/aboutcer.png";
import {
  FaHtml5, FaCss3Alt, FaBootstrap, FaReact, FaNodeJs, FaGithub, FaGit, FaCodepen
} from "react-icons/fa6";
import { SiJquery, SiWebpack, SiDaisyui, SiAdobephotoshop } from "react-icons/si";
import { RiTailwindCssFill, RiNextjsLine, RiNpmjsFill } from "react-icons/ri";
import { IoLogoJavascript } from "react-icons/io";
import { GiServerRack } from "react-icons/gi";
import { VscVscode } from "react-icons/vsc";
import { MdOutlineTerminal } from "react-icons/md";
import { TbBrandRedux } from "react-icons/tb";
import { AiOutlineAntDesign } from "react-icons/ai";
import { FiTrello, FiFigma } from "react-icons/fi";
import { BiLogoNetlify } from "react-icons/bi";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const About = () => {
  // base settings
  const settingsBase = {
    dots: false,
    infinite: true,
    slidesToShow: 6,
    slidesToScroll: 1,
    autoplay: true,
    speed: 6000,
    autoplaySpeed: 0,
    cssEase: "linear",
    arrows: false,
    pauseOnHover: false,
    swipeToSlide: true,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 5 } },
      { breakpoint: 1024, settings: { slidesToShow: 4 } },
      { breakpoint: 768,  settings: { slidesToShow: 3 } },
      { breakpoint: 480,  settings: { slidesToShow: 2 } },
      { breakpoint: 360,  settings: { slidesToShow: 1 } }, // extra small screen
    ],
  };

  const settingsRight = { ...settingsBase, rtl: false }; 
  const settingsLeft  = { ...settingsBase, rtl: true  };

  const skills = [
    { icon: <FaHtml5 className='text-[20px] text-html' />, name: 'HTML' },
    { icon: <FaCss3Alt className='text-[20px] text-CSS' />, name: 'CSS' },
    { icon: <FaBootstrap className='text-[20px] text-boots' />, name: 'Bootstrap' },
    { icon: <SiJquery className='text-[20px] text-jqery' />, name: 'jQuery' },
    { icon: <RiTailwindCssFill className='text-[20px] text-tailw' />, name: 'TailwindCSS' },
    { icon: <IoLogoJavascript className='text-[20px] text-java' />, name: 'JavaScript' },
    { icon: <FaReact className='text-[20px] text-react' />, name: 'ReactJS' },
    { icon: <FaNodeJs className='text-[20px] text-node' />, name: 'NodeJS' },
    { icon: <RiNextjsLine className='text-[20px]' />, name: 'Next JS' },
    { icon: <GiServerRack className='text-[20px] text-api' />, name: 'API' },
    { icon: <VscVscode className='text-[20px] text-vs' />, name: 'VSCode' },
    { icon: <FaGithub className='text-[20px]' />, name: 'GitHub' },
    { icon: <MdOutlineTerminal className='text-[20px] text-ter' />, name: 'Terminal' },
    { icon: <TbBrandRedux className='text-[20px] text-redux' />, name: 'Redux' },
    { icon: <FaGit className='text-[20px] text-git' />, name: 'Git' },
    { icon: <AiOutlineAntDesign className='text-[20px] text-antd' />, name: 'AntDesign' },
    { icon: <FaCodepen className='text-[20px]' />, name: 'CodePen' },
    { icon: <FiTrello className='text-[20px] text-trello' />, name: 'Trello' },
    { icon: <BiLogoNetlify className='text-[20px] text-netli' />, name: 'Netlify' },
    { icon: <SiDaisyui className='text-[20px] text-daisy' />, name: 'DaisyUI' },
    { icon: <SiWebpack className='text-[20px] text-web' />, name: 'Webpack' },
    { icon: <RiNpmjsFill className='text-[20px] text-npm' />, name: 'NPM' },
    { icon: <FiFigma className='text-[20px]' />, name: 'Figma' },
    { icon: <SiAdobephotoshop className='text-[20px] text-PH' />, name: 'Photoshop' },
  ];

  return (
    <section id="about">
      <div className="bg-aboutback py-12">
        <Container>
          {/* heading */}
          <Flex>
            <div className="relative m-auto text-center">
              <h3 className="font-bold text-[64px] sm:text-[80px] md:text-[104px] lg:text-[132px] text-white/10 leading-none">
                ABOUT ME
              </h3>
            </div>
          </Flex>

          {/* about text + image */}
          <div className="grid md:grid-cols-2 gap-6 mt-8 items-center">
            <div className="text-center md:text-left">
              <h3 className="font-bold text-[20px] sm:text-[22px] md:text-[24px] lg:text-[24px] text-white font-openS">
                Hi, I’m <span className="text-hoverM">SHANAJ AKTER</span> – Frontend Developer
              </h3>
              <p className="text-[14px] sm:text-[14px] md:text-[16px] lg:text-[18px] font-openS text-aboutP pt-4 leading-7">
                I trained at South Asia’s top IT institute and have successfully completed over 20+ live projects during my training. These projects were built to simulate real-world client requirements, helping me master turning simple templates into modern, responsive user interfaces with clean, optimized code.
              </p>
              <p className="text-[14px] sm:text-[14px] md:text-[16px] lg:text-[18px] font-openS text-aboutP pt-4 leading-7">
                I ensure smooth performance across all devices and focus on delivering high-quality, budget-friendly solutions on time — preparing myself to help businesses grow with a professional online presence.
              </p>
            </div>
            <div className="flex justify-center md:justify-end">
              <div className="w-[160px] h-[160px] sm:w-[180px] sm:h-[180px] md:w-[200px] md:h-[200px] rounded-full shadow-fuchsia-200 shadow-xl overflow-hidden">
                <Image imgSrc={about} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          {/* skills sliders */}
          <div className="mt-10">
            <Flex>
              <div className="relative m-auto text-center">
                <h3 className="font-bold text-[64px] sm:text-[80px] md:text-[104px] lg:text-[132px] text-white/10 leading-none">
                  WHAT I USE
                </h3>
              </div>
            </Flex>

            {/* 1st row */}
            <Slider key="row1" {...settingsRight}>
              {skills.map((skill, index) => (
                <div key={index} className="flex justify-center px-1 sm:px-2">
                  <div className="py-1 px-2 sm:py-[5px] sm:px-[16px] bg-hoverM/20 
                                  flex flex-col sm:flex-row items-center 
                                  gap-1 sm:gap-x-2 rounded-[5px] shadow-md min-w-[70px]">
                    {skill.icon}
                    <p className="text-[8px] sm:text-[10px] text-white font-openS text-center">
                      {skill.name}
                    </p>
                  </div>
                </div>
              ))}
            </Slider>

            {/* 2nd row */}
            <div className="mt-4" dir="rtl">
              <Slider key="row2" {...settingsLeft}>
                {skills.map((skill, index) => (
                  <div key={index} className="flex justify-center px-1 sm:px-2">
                    <div className="py-1 px-2 sm:py-[5px] sm:px-[16px] bg-hoverM/20 
                                    flex flex-col sm:flex-row items-center 
                                    gap-1 sm:gap-x-2 rounded-[5px] shadow-md min-w-[70px]">
                      {skill.icon}
                      <p className="text-[8px] sm:text-[10px] text-white font-openS text-center">
                        {skill.name}
                      </p>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>

            {/* 3rd row */}
            <div className="mt-4">
              <Slider key="row3" {...settingsRight}>
                {skills.map((skill, index) => (
                  <div key={index} className="flex justify-center px-1 sm:px-2">
                    <div className="py-1 px-2 sm:py-[5px] sm:px-[16px] bg-hoverM/20 
                                    flex flex-col sm:flex-row items-center 
                                    gap-1 sm:gap-x-2 rounded-[5px] shadow-md min-w-[70px]">
                      {skill.icon}
                      <p className="text-[8px] sm:text-[10px] text-white font-openS text-center">
                        {skill.name}
                      </p>
                    </div>
                  </div>
                ))}
              </Slider>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default About;
