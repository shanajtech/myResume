import React from 'react'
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

const Skills = () => {
      const settingsBase = {
    dots: false,
    infinite: true,
    slidesToShow: 7,
    slidesToScroll: 1,
    autoplay: true,
    speed: 6000,
    autoplaySpeed: 0,
    cssEase: "linear",
    arrows: false,
    centerMode: false,
    variableWidth: false,
    pauseOnHover: false,
    swipeToSlide: true,
    // responsive: [
    //   { breakpoint: 1280, settings: { slidesToShow: 5 } },
    //   { breakpoint: 1024, settings: { slidesToShow: 4 } },
    //   { breakpoint: 768,  settings: { slidesToShow: 3 } },
    //   { breakpoint: 480,  settings: { slidesToShow: 2 } },
    // ],
  };
    const settingsRight = { ...settingsBase, rtl: false }; // right→left (default)
  const settingsLeft  = { ...settingsBase, rtl: true  }; // left→right
  const skills = [
    { icon: <FaHtml5 className='text-[20px] text-html' />, name: 'HTML' },
    { icon: <FaCss3Alt className='text-[20px] text-CSS' />, name: 'CSS' },
    { icon: <FaBootstrap className='text-[20px] text-boots' />, name: 'Bootstrap' },
    { icon: <SiJquery className='text-[20px] text-jqery' />, name: 'jQuery' },
    { icon: <RiTailwindCssFill className='text-[20px] text-tailw' />, name: 'TailwindCSS' },
    { icon: <IoLogoJavascript className='text-[20px] text-java' />, name: 'JavaScript' },
    { icon: <FaReact className='text-[20px] text-react' />, name: 'React JS' },
    { icon: <FaNodeJs className='text-[20px] text-node' />, name: 'Node JS' },
    { icon: <RiNextjsLine className='text-[20px]' />, name: 'Next JS' },
    { icon: <GiServerRack className='text-[20px] text-api' />, name: 'API' },
    { icon: <VscVscode className='text-[20px] text-vs' />, name: 'VS Code' },
    { icon: <FaGithub className='text-[20px]' />, name: 'GitHub' },
    { icon: <MdOutlineTerminal className='text-[20px] text-ter' />, name: 'Terminal' },
    { icon: <TbBrandRedux className='text-[20px] text-redux' />, name: 'Redux' },
    { icon: <FaGit className='text-[20px] text-git' />, name: 'Git' },
    { icon: <AiOutlineAntDesign className='text-[20px] text-antd' />, name: 'Ant Design' },
    { icon: <FaCodepen className='text-[20px]' />, name: 'CodePen' },
    { icon: <FiTrello className='text-[20px] text-trello' />, name: 'Trello' },
    { icon: <BiLogoNetlify className='text-[20px] text-netli' />, name: 'Netlify' },
    { icon: <SiDaisyui className='text-[20px] text-daisy' />, name: 'Daisy UI' },
    { icon: <SiWebpack className='text-[20px] text-web' />, name: 'Webpack' },
    { icon: <RiNpmjsFill className='text-[20px] text-npm' />, name: 'NPM' },
    { icon: <FiFigma className='text-[20px]' />, name: 'Figma' },
    { icon: <SiAdobephotoshop className='text-[20px] text-PH' />, name: 'Photoshop' },
  ];
  return (
  <div className="bg-aboutback py-9">
      <Container>
        {/* heading */}
        <Flex>
          <div className="relative m-auto">
            <div className="font-bold text-[132px] text-white/10">
              <h3>ABOUT ME</h3>
            </div>
            <div className="absolute top-[80px] left-[195px] text-[38px] font-openS font-bold text-white">
              <h3>Behind The Code</h3>
            </div>
          </div>
        </Flex>

        {/* about text */}
        <div className="flex justify-between">
          <div className="w-[70%]">
            <h3 className='font-bold text-[28px] text-white font-openS pt-5'>
              Hi, I’m <span className='text-[28px] text-hoverM text-shadow-2xs text-shadow-white '>SHANAJ AKTER</span> – Frontend Developer
            </h3>
            <p className='text-[18px] font-openS font-normal text-aboutP pt-5 leading-8'>
              "I trained at South Asia’s top IT institute and have completed over 500 live projects. I turn simple templates into modern, responsive websites with clean code, delivering smooth, budget-friendly experiences on time."
            </p>
          </div>
          <div className="w-[200px] h-[200px] rounded-[100%] shadow-fuchsia-200 shadow-xl/30 overflow-hidden">
            <Image imgSrc={about} className={"w-full"} />
          </div>
        </div>

        {/* skills sliders */}
        <div className="mt-5">
          <h3 className='text-[28px] font-openS font-bold text-white pb-4'>My Skills</h3>

          {/* 1st row — right→left */}
          <Slider key="row1" {...settingsRight}>
            {skills.map((skill, index) => (
              <div key={index} className="flex justify-center px-2">
                <div className="py-[5px] px-[20px] bg-hoverM/20 flex items-center gap-x-2 rounded-[5px] shadow-xl">
                  {skill.icon}
                  <p className='text-[16px] text-white font-normal font-openS'>{skill.name}</p>
                </div>
              </div>
            ))}
          </Slider>

          {/* 2nd row — left→right (force with dir="rtl") */}
          <div className="mt-[20px]" dir="rtl">
            <Slider key="row2" {...settingsLeft}>
              {skills.map((skill, index) => (
                <div key={index} className="flex justify-center px-2">
                  <div className="py-[5px] px-[20px] bg-hoverM/20 flex items-center gap-x-2 rounded-[5px] shadow-xl">
                <div className="">
                      {skill.icon}
                </div>
                    <p className='text-[16px] text-white font-normal font-openS'>{skill.name}</p>
                  </div>
                </div>
              ))}
            </Slider>
          </div>

          {/* 3rd row — right→left */}
          <div className="mt-[20px]">
            <Slider key="row3" {...settingsRight}>
              {skills.map((skill, index) => (
                <div key={index} className="flex justify-center px-2">
                  <div className="py-[5px] px-[20px] bg-hoverM/20 flex items-center gap-x-2 rounded-[5px] shadow-xl">
                    {skill.icon}
                    <p className='text-[16px] text-white font-normal font-openS'>{skill.name}</p>
                  </div>
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Skills
