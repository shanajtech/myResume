






import React from 'react'
import Container from '../Container'
import { ReactTyped } from "react-typed";
import Image from '../Image';
import banner from "../../assets/banner5.png"
import { IoIosArrowDown } from "react-icons/io";

const Banner = () => {
  return (
    <div className="relative">
      {/* Background Image */}
      <Image imgSrc={banner} imgAlt={"banner"} className={"w-full h-[90vh] object-cover"} />

      {/* Overlay Content */}
      <div className="absolute inset-0  flex flex-col items-center justify-center text-center px-4">
        <h1 className="font-semibold text-white font-openS 
          text-[22px] sm:text-[26px] md:text-[32px] lg:text-[38px] mb-4">
          WELCOME
        </h1>

        {/* Typed Text */}
        <div className="text-white font-openS font-bold 
          text-[24px] sm:text-[28px] md:text-[34px] lg:text-[42px]">
          <ReactTyped
            strings={[
              "To The World of Code.",
              "I'm Full Time Freelancer.",
              "I'm Frontend Developer.",
            ]}
            typeSpeed={70}
            backSpeed={50}
            loop
          />
        </div>

        {/* Button */}
        <div className="mt-6">
          <a href="https://shanajtech.github.io/myCV/">
            <button className="py-3 px-6 text-sm sm:text-base font-medium font-openS rounded-full
             text-hoverM hover:bg-hoverM hover:text-white 
              shadow-lg shadow-fuchsia-200/50 transition">
              View My Resume
            </button>
          </a>
        </div>

        {/* Down Arrow */}
        <IoIosArrowDown
          className="text-3xl mt-10 text-white animate-bounce"
          style={{ animationDuration: '2s' }}
        />
      </div>
    </div>
  )
}

export default Banner






