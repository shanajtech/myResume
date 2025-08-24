// import React from 'react'
// import Container from '../Container'
// import Flex from '../Flex'
// import { CgWebsite } from "react-icons/cg";
// import { GrIntegration } from "react-icons/gr";
// import { GiUpgrade } from "react-icons/gi";
// import { SiEclipseadoptium } from "react-icons/si";
// import { TbVersions } from "react-icons/tb";
// import { MdSupportAgent } from "react-icons/md";
// const ServicePart = () => {
//     return (
//         <>
//         <section id="services">
//             <div className="bg-headerM py-9">
//                 <Container>
//                     <Flex>

//                         <div className="relative m-auto">
//                             <div className="font-bold text-[132px] sm:text-[80px] text-white/10">
//                                 <h3>SERVICES</h3>
//                             </div>
//                             <div className="absolute top-[80px] sm:top-[40px] left-[155px] sm:left-[95px] text-[38px] sm:text-[28px] font-openS font-bold text-white">
//                                 <h3>Services I Offer</h3>
//                             </div>
//                         </div>

//                     </Flex>
//                     <div className="flex justify-between gap-x-4 lg:ml-[20px] lg:mr-[20px] md:mr-[20px] md:ml-[20px]">
//                         <div className="py-[75px] px-[13px]  rounded-[5px] border-box text-center
//                          shadow-xl shadow-fuchsia-200/50">
//                           <CgWebsite className='text-white m-auto text-[38px]'/>
//                             <h3 className='text-[24px] lg:text-[20px] md:text-[14px] font-openS font-bold text-white mt-[15px]'>Responsive Web Design</h3>
//                             <p className='text-[18px] md:text-[12px] font-openS font-normal text-aboutP pt-5 leading-8'>I create pixel-perfect, responsive UI for mobile, tablet, and desktop using Tailwind CSS, Bootstrap, and custom CSS.</p>
//                         </div>
//                         <div className="py-[75px] px-[13px]  rounded-[5px] border-box text-center shadow-xl shadow-fuchsia-200/50">
//                           <GrIntegration className='text-white m-auto text-[38px]'/>
//                             <h3 className='text-[24px] lg:text-[20px] md:text-[14px] font-openS font-bold text-white mt-[15px]'>Integration & Functionality </h3>
//                             <p className='text-[18px] md:text-[12px] font-openS font-normal text-aboutP pt-5 leading-8'>I collect and integrate data from APIs (REST/JSON), such as country information, for dynamic web applications.</p>
//                         </div>
//                         <div className="py-[75px] px-[13px]  rounded-[5px] border-box text-center shadow-xl shadow-fuchsia-200/50">
//                           <GiUpgrade className='text-white m-auto text-[38px]'/>
//                             <h3 className='text-[24px] lg:text-[20px] md:text-[14px] font-openS font-bold text-white mt-[15px]'>Website Upgrade</h3>
//                             <p className='text-[18px] md:text-[12px] font-openS font-normal text-aboutP pt-5 leading-8'>I redesign and enhance websites with modern layouts, visually appealing UI, and improved user experience.</p>
//                         </div>
                  
                    
                    

//                     </div>






//                             <div className="flex justify-between gap-x-2 mt-4 lg:ml-[20px] lg:mr-[20px] md:mr-[20px] md:ml-[20px]">
//                         <div className="py-[75px] px-[13px]  rounded-[5px] border-box text-center shadow-xl shadow-fuchsia-200/50">
//                           <SiEclipseadoptium className='text-white m-auto text-[38px]'/>
//                             <h3 className='text-[24px] lg:text-[20px] md:text-[14px] font-openS font-bold text-white mt-[15px]'>UI/UX Implementation</h3>
//                             <p className='text-[18px] md:text-[12px] font-openS font-normal text-aboutP pt-5 leading-8'>I convert Figma, PSD, or XD designs into pixel-perfect, responsive frontends with smooth animations and transitions.</p>
//                         </div>
//                         <div className="py-[75px] px-[13px]  rounded-[5px] border-box text-center shadow-xl shadow-fuchsia-200/50">
//                           <TbVersions className='text-white m-auto text-[38px]'/>
//                             <h3 className='text-[24px] lg:text-[20px] md:text-[14px] font-openS font-bold text-white mt-[15px]'>Versioning & Deployment </h3>
//                             <p className='text-[18px] md:text-[12px] font-openS font-normal text-aboutP pt-5 leading-8'>Organize and manage frontend design projects using Git & GitHub for seamless collaboration and version control.</p>
//                         </div>
//                         <div className="py-[75px] px-[13px]  rounded-[5px] border-box text-center shadow-xl shadow-fuchsia-200/50">
//                           <MdSupportAgent className='text-white m-auto text-[38px]'/>
//                             <h3 className='text-[24px] lg:text-[20px] md:text-[14px] font-openS font-bold text-white mt-[15px]'>Fast & Friendly Support</h3>
//                             <p className='text-[18px] md:text-[12px] font-openS font-normal text-aboutP pt-5 leading-8'>Enjoy 24/7 fast and friendly support anytime-so you can work with us confidently, anytime, without hesitation.</p>
//                         </div>
                  
//                     </div>
//                 </Container>
//             </div>
//             </section>
//         </>
//     )
// }

// export default ServicePart


import React from "react";
import Container from "../Container";
import Flex from "../Flex";
import { CgWebsite } from "react-icons/cg";
import { GrIntegration } from "react-icons/gr";
import { GiUpgrade } from "react-icons/gi";
import { SiEclipseadoptium } from "react-icons/si";
import { TbVersions } from "react-icons/tb";
import { MdSupportAgent } from "react-icons/md";

const ServicePart = () => {
  return (
    <section id="services">
      <div className="bg-headerM py-9">
        <Container>
          <Flex>
            {/* Section Heading */}
            <div className="relative m-auto text-center">
              <h3 className="font-bold text-[64px] sm:text-[80px] md:text-[104px] lg:text-[132px] text-white/10 leading-none">
                SERVICES
              </h3>
            
            </div>
          </Flex>

          {/* Services Cards */}
          <div className="flex flex-wrap justify-center gap-6 mt-10">
            {/* Card 1 */}
            <div className="w-full sm:w-[48%] lg:w-[30%] py-6 px-4 rounded-[5px] text-center shadow-xl shadow-fuchsia-200/50">
              <CgWebsite className="text-white m-auto text-[38px]" />
              <h3 className="text-[24px] sm:text-[20px] font-openS font-bold text-white mt-4">
                Responsive Web Design
              </h3>
              <p className="text-[16px] sm:text-[14px] font-openS text-aboutP mt-3 leading-7">
                I create pixel-perfect, responsive UI for mobile, tablet, and desktop using Tailwind CSS, Bootstrap, and custom CSS.
              </p>
            </div>

            {/* Card 2 */}
            <div className="w-full sm:w-[48%] lg:w-[30%] py-6 px-4 rounded-[5px] text-center shadow-xl shadow-fuchsia-200/50">
              <GrIntegration className="text-white m-auto text-[38px]" />
              <h3 className="text-[24px] sm:text-[20px] font-openS font-bold text-white mt-4">
                Integration & Functionality
              </h3>
              <p className="text-[16px] sm:text-[14px] font-openS text-aboutP mt-3 leading-7">
                I collect and integrate data from APIs (REST/JSON), such as country information, for dynamic web applications.
              </p>
            </div>

            {/* Card 3 */}
            <div className="w-full sm:w-[48%] lg:w-[30%] py-6 px-4 rounded-[5px] text-center shadow-xl shadow-fuchsia-200/50">
              <GiUpgrade className="text-white m-auto text-[38px]" />
              <h3 className="text-[24px] sm:text-[20px] font-openS font-bold text-white mt-4">
                Website Upgrade
              </h3>
              <p className="text-[16px] sm:text-[14px] font-openS text-aboutP mt-3 leading-7">
                I redesign and enhance websites with modern layouts, visually appealing UI, and improved user experience.
              </p>
            </div>

            {/* Card 4 */}
            <div className="w-full sm:w-[48%] lg:w-[30%] py-6 px-4 rounded-[5px] text-center shadow-xl shadow-fuchsia-200/50">
              <SiEclipseadoptium className="text-white m-auto text-[38px]" />
              <h3 className="text-[24px] sm:text-[20px] font-openS font-bold text-white mt-4">
                UI/UX Implementation
              </h3>
              <p className="text-[16px] sm:text-[14px] font-openS text-aboutP mt-3 leading-7">
                I convert Figma, PSD, or XD designs into pixel-perfect, responsive frontends with smooth animations and transitions.
              </p>
            </div>

            {/* Card 5 */}
            <div className="w-full sm:w-[48%] lg:w-[30%] py-6 px-4 rounded-[5px] text-center shadow-xl shadow-fuchsia-200/50">
              <TbVersions className="text-white m-auto text-[38px]" />
              <h3 className="text-[24px] sm:text-[20px] font-openS font-bold text-white mt-4">
                Versioning & Deployment
              </h3>
              <p className="text-[16px] sm:text-[14px] font-openS text-aboutP mt-3 leading-7">
                Organize and manage frontend design projects using Git & GitHub for seamless collaboration and version control.
              </p>
            </div>

            {/* Card 6 */}
            <div className="w-full sm:w-[48%] lg:w-[30%] py-6 px-4 rounded-[5px] text-center shadow-xl shadow-fuchsia-200/50">
              <MdSupportAgent className="text-white m-auto text-[38px]" />
              <h3 className="text-[24px] sm:text-[20px] font-openS font-bold text-white mt-4">
                Fast & Friendly Support
              </h3>
              <p className="text-[16px] sm:text-[14px] font-openS text-aboutP mt-3 leading-7">
                Enjoy 24/7 fast and friendly support anytime-so you can work with us confidently, anytime, without hesitation.
              </p>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default ServicePart;

