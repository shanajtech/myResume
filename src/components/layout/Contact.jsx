// import React from 'react'
// import Container from '../Container'
// import Flex from '../Flex'
// import { FaLinkedin } from "react-icons/fa6";
// import { FaSquareWhatsapp  } from "react-icons/fa6";
// import { FaFacebookSquare,FaInstagramSquare} from "react-icons/fa";
// import { FaXTwitter } from "react-icons/fa6";
// import { BiLogoGmail } from "react-icons/bi";
// const Contact = () => {
//   return (
//     <>
// <section id="contact">
//       <div className="py-10 bg-aboutback">
// <Container>
//    <Flex>
//           <div className="relative m-auto">
//             <div className="font-bold text-[132px] text-white/10">
//               <h3>CONTACT</h3>
//             </div>
//             <div className="absolute top-[80px] left-[195px] text-[38px] font-openS font-bold text-white">
//               <h3>Get in Touch</h3>
//             </div>
//           </div>
//         </Flex>



// <Flex className={"justify-between gap-x-4"}>
//     <div className="w-[50%] h-[100%] mt-1 rounded-[5px] border-box text-center shadow-xl/30 shadow-fuchsia-200/50">
//         <h3 className='text-[38px] font-openS font-bold text-white'>Grab a Coffee with Me.</h3>
//         <p className='text-[18px] font-openS font-normal text-aboutP pt-5 leading-8'>“Connect with me and share your innovative ideas over a coffee. Let’s exchange thoughts, inspire each other, and build something amazing together.</p>
//         <div className="icon flex gap-x-4 justify-center text-[24px] mt-[20px] mb-[20px] text-white">
//         <a href="https://www.linkedin.com/in/shanaj-akter-6036a9379/"><FaLinkedin className='text-[20px] hover:text-hoverM'/></a>
//         <a href="https://www.facebook.com/profile.php?id=61579323114951"><FaFacebookSquare className='text-[20px] hover:text-hoverM'/></a>
//          <a href=" https://x.com/shanajj3399"><FaXTwitter className='text-[20px] hover:text-hoverM'/></a>
//          <a href="https://www.instagram.com/shana_jjakter/"> <FaInstagramSquare className='text-[20px] hover:text-hoverM'/></a>
//          <a href="https://wa.me/8801732803399"> <FaSquareWhatsapp className='text-[20px] hover:text-hoverM'/></a>
//          <a href="mailto:shanajj3399@gmail.com"> <BiLogoGmail className='text-[20px] hover:text-hoverM'/></a>
    
//         </div>
//     </div>
//     <div className="w-[50%] h-[100%]">
//         <form method=''>
//  <div className="flex justify-between">
//      <input type="text" placeholder="Your Name" required className='py-[10px] px-[20px] mt-4 mb-4 shadow-xl/30
//       shadow-fuchsia-200/50 rounded-[5px] border-1 border-hoverM w-[48%] text-white font-openS font-normal text-[16px]'/>
//   <input type="email" placeholder="Your Email" required className='py-[10px] px-[20px] mt-4 mb-4 shadow-xl/30
//       shadow-fuchsia-200/50 rounded-[5px] border-1 border-hoverM w-[48%] text-white font-openS font-normal text-[16px]'/>
//  </div>
//   <textarea placeholder="Your Message" rows="5" required className='w-full py-[10px] px-[20px] mt-4 mb-4 shadow-xl/30 shadow-fuchsia-200/50 rounded-[5px] border-1 border-hoverM text-white font-openS font-normal text-[16px]'></textarea>
//   <button type="submit" className='py-[10px] px-[30px] shadow-xl/30 ml-[250px] mt-4
//       shadow-fuchsia-200/50 rounded-[5px] border-1 border-hoverM text-white font-openS font-normal text-[16px]'>SUBMIT</button>
// </form>
// </div>
// </Flex>
// </Container>
//       </div>
// </section>
//     </>
//   )
// }

// export default Contact

// amar kora code

// import React, { useRef, useState } from 'react';
// import emailjs from '@emailjs/browser';
// import Container from '../Container';
// import Flex from '../Flex';
// import { FaLinkedin } from "react-icons/fa6";
// import { FaSquareWhatsapp } from "react-icons/fa6";
// import { FaFacebookSquare, FaInstagramSquare } from "react-icons/fa";
// import { FaXTwitter } from "react-icons/fa6";
// import { BiLogoGmail } from "react-icons/bi";

// const Contact = () => {
//   const form = useRef();
//   const [status, setStatus] = useState(""); // "" | "sending" | "success" | "error"

//   const sendEmail = (e) => {
//     e.preventDefault();
//     setStatus("sending");

//     emailjs.sendForm(
//       'service_db51pf5',
//       'template_5clxc35',
//       form.current,
//       'Erhq3DkpcDMglvNds'
//     )
//     .then((result) => {
//       console.log('Email sent successfully:', result.text);
//       setStatus("success");
//       form.current.reset();
//       setTimeout(() => setStatus(""), 4000); // status clear after 4 sec
//     }, (error) => {
//       console.log('Email sending error:', error.text);
//       setStatus("error");
//       setTimeout(() => setStatus(""), 4000);
//     });
//   };

//   return (
//     <section id="contact">
//       <div className="py-10 bg-aboutback">
//         <Container>
//           <Flex>
//             <div className="relative m-auto">
//               <div className="font-bold text-[132px] sm:text-[80px] text-white/10">
//                 <h3>CONTACT</h3>
//               </div>
//               <div className="absolute top-[80px] sm:top-[40px] left-[195px] sm:left-[100px] text-[38px] sm:text-[28px] font-openS font-bold text-white">
//                 <h3>Get in Touch</h3>
//               </div>
//             </div>
//           </Flex>

//           <Flex className={"justify-between gap-x-4 lg:ml-[20px] md:ml-[20px] sm:ml-[20px]"}>
//             <div className="w-[50%] h-[100%] mt-11 rounded-[5px] border-box text-center shadow-xl shadow-fuchsia-200/50">
//               <h3 className='text-[34px] md:text-[28px] font-openS font-bold text-white'>Grab a Coffee with Me.</h3>
//               <p className='text-[14px] md-text-[12px] font-openS font-normal text-aboutP pt-5 leading-8'>
//                 “Connect with me and share your innovative ideas over a coffee. Let’s exchange thoughts, inspire each other, and build something amazing together.”
//               </p>
//               <div className="icon flex gap-x-4 justify-center text-[24px] mt-[20px] mb-[20px] text-white">
//                 <a href="https://www.linkedin.com/in/shanaj-akter-6036a9379/"><FaLinkedin className='text-[20px] hover:text-hoverM'/></a>
//                 <a href="https://www.facebook.com/profile.php?id=61579323114951"><FaFacebookSquare className='text-[20px] hover:text-hoverM'/></a>
//                 <a href="https://x.com/shanajj3399"><FaXTwitter className='text-[20px] hover:text-hoverM'/></a>
//                 <a href="https://www.instagram.com/shana_jjakter/"><FaInstagramSquare className='text-[20px] hover:text-hoverM'/></a>
//                 <a href="https://wa.me/8801732803399"><FaSquareWhatsapp className='text-[20px] hover:text-hoverM'/></a>
//                 <a href="mailto:shanajj3399@gmail.com"><BiLogoGmail className='text-[20px] hover:text-hoverM'/></a>
//               </div>
//             </div>

//             <div className="w-[50%] h-[100%] relative lg:mr-[20px] md:mr-[20px] sm:mr-[20px]">
//               <form ref={form} onSubmit={sendEmail}>
//                 <div className="flex justify-between">
//                   <input 
//                     type="text" 
//                     name="user_name"
//                     placeholder="Your Name" 
//                     required 
//                     className='py-[10px] px-[20px] mt-4 mb-4 shadow-xl shadow-fuchsia-200/50 rounded-[5px]  border-hoverM w-[48%] text-white font-openS font-normal text-[16px]'
//                   />
//                   <input 
//                     type="email" 
//                     name="user_email"
//                     placeholder="Your Email" 
//                     required 
//                     className='py-[10px] px-[20px] mt-4 mb-4 shadow-xl shadow-fuchsia-200/50 rounded-[5px]  border-hoverM w-[48%] text-white font-openS font-normal text-[16px]'
//                   />
//                 </div>
//                 <textarea 
//                   name="message"
//                   placeholder="Your Message" 
//                   rows="5" 
//                   required 
//                   className='w-full py-[10px] px-[20px] mt-4 mb-4 shadow-xl shadow-fuchsia-200/50 rounded-[5px]  border-hoverM text-white font-openS font-normal text-[16px]'
//                 ></textarea>
//                 <button 
//                   type="submit" 
//                   disabled={status === "sending"}
//                   className={`py-[10px] px-[30px] ml-[225px] mt-4 rounded-[5px] sm:ml-[20px]  shadow-xl shadow-fuchsia-200/50 border-hoverM text-white font-openS font-normal text-[16px]
//                     ${status === "sending" ? ' cursor-not-allowed' : ' hover:bg-hoverM'}`}
//                 >
//                   {status === "sending" ? "Sending..." : "SUBMIT"}
//                 </button>
//               </form>

//               {status === "success" && (
//                 <div className="absolute top-[-30px] right-0 bg-hoverM text-white p-3 rounded shadow-md mt-2">
//                   Message sent successfully!
//                 </div>
//               )}
//               {status === "error" && (
//                 <div className="absolute top-0 right-0 bg-red-500 text-white p-3 rounded shadow-md mt-2">
//                   Failed to send message. Try again!
//                 </div>
//               )}
//             </div>
//           </Flex>
//         </Container>
//       </div>
//     </section>
//   );
// };

// export default Contact;

// import React, { useRef, useState } from 'react';
// import emailjs from '@emailjs/browser';
// import Container from '../Container';
// import Flex from '../Flex';
// import { FaLinkedin } from "react-icons/fa6";
// import { FaSquareWhatsapp } from "react-icons/fa6";
// import { FaFacebookSquare, FaInstagramSquare } from "react-icons/fa";
// import { FaXTwitter } from "react-icons/fa6";
// import { BiLogoGmail } from "react-icons/bi";


import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import Container from '../Container';
import Flex from '../Flex';
import { FaLinkedin } from "react-icons/fa6";
import { FaSquareWhatsapp } from "react-icons/fa6";
import { FaFacebookSquare, FaInstagramSquare } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { BiLogoGmail } from "react-icons/bi";

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState(""); // "" | "sending" | "success" | "error"

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs.sendForm(
      'service_db51pf5',
      'template_5clxc35',
      form.current,
      'Erhq3DkpcDMglvNds'
    )
    .then((result) => {
      console.log('Email sent successfully:', result.text);
      setStatus("success");
      form.current.reset();
      setTimeout(() => setStatus(""), 4000);
    }, (error) => {
      console.log('Email sending error:', error.text);
      setStatus("error");
      setTimeout(() => setStatus(""), 4000);
    });
  };

  return (
    <section id="contact">
      <div className="py-12 bg-aboutback">
        <Container>
          {/* Heading */}
          <Flex>
            <div className="relative m-auto text-center">
              <h3 className="font-bold text-[64px] sm:text-[80px] md:text-[104px] lg:text-[132px] text-white/10 leading-none">CONTACT</h3>
      
            </div>
          </Flex>

          {/* Content */}
          <div className="flex flex-col lg:flex-row gap-8 mt-12">
            {/* Left: Info + Socials */}
            <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left gap-6">
              <h3 className="text-[28px] sm:text-[24px] font-openS font-bold text-white">
                Grab a Coffee with Me.
              </h3>
              <p className="text-[16px] sm:text-[14px] font-openS text-aboutP leading-7">
                Connect with me and share your innovative ideas over a coffee. Let’s exchange thoughts, inspire each other, and build something amazing together.
              </p>

              {/* Social Icons */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-4 mt-4 text-white text-[20px]">
                <a href="https://www.linkedin.com/in/shanajtech/"><FaLinkedin className='hover:text-hoverM'/></a>
                <a href="https://www.facebook.com/profile.php?id=61579323114951"><FaFacebookSquare className='hover:text-hoverM'/></a>
                <a href="https://x.com/shanajtech"><FaXTwitter className='hover:text-hoverM'/></a>
                <a href="https://www.instagram.com/shanajtech/"><FaInstagramSquare className='hover:text-hoverM'/></a>
                <a href="https://wa.me/8801732803399"><FaSquareWhatsapp className='hover:text-hoverM'/></a>
                <a href="mailto:shanajj3399@gmail.com"><BiLogoGmail className='hover:text-hoverM'/></a>
              </div>
            </div>

            {/* Right: Form */}
            <div className="w-full lg:w-1/2">
              <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row gap-4">
                  <input 
                    type="text" 
                    name="user_name"
                    placeholder="Your Name" 
                    required 
                    className='flex-1 py-3 px-4 rounded-[5px] shadow-xl shadow-fuchsia-200/50 border-hoverM bg-transparent text-white font-openS'
                  />
                  <input 
                    type="email" 
                    name="user_email"
                    placeholder="Your Email" 
                    required 
                    className='flex-1 py-3 px-4 rounded-[5px] shadow-xl shadow-fuchsia-200/50 border-hoverM bg-transparent text-white font-openS'
                  />
                </div>
                <textarea 
                  name="message"
                  placeholder="Your Message" 
                  rows="5" 
                  required 
                  className='w-full py-3 px-4 rounded-[5px] shadow-xl shadow-fuchsia-200/50 border-hoverM bg-transparent text-white font-openS'
                ></textarea>
                <button 
                  type="submit" 
                  disabled={status === "sending"}
                  className={`py-3 px-6 rounded-[5px] shadow-xl shadow-fuchsia-200/50 border-hoverM text-white font-openS text-[16px] mt-2 self-center sm:self-start
                    ${status === "sending" ? 'cursor-not-allowed' : 'hover:bg-hoverM transition-colors duration-300'}`}
                >
                  {status === "sending" ? "Sending..." : "SUBMIT"}
                </button>
              </form>

              {/* Status Messages */}
              {status === "success" && (
                <div className="mt-2 bg-hoverM text-white p-3 rounded shadow-md text-center">
                  Message sent successfully!
                </div>
              )}
              {status === "error" && (
                <div className="mt-2 bg-red-500 text-white p-3 rounded shadow-md text-center">
                  Failed to send message. Try again!
                </div>
              )}
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
};

export default Contact;

