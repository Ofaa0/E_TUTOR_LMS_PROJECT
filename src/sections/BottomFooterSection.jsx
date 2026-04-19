import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { IoLogoTwitter } from "react-icons/io";
import { IoLogoYoutube } from "react-icons/io";
import { data, info, links } from "../data";
import LanguageSelect from "../LanguageSelect";

const BottomFooterSection = () => {
  return (
    <>
      <div className="dowen w-full flex items-center justify-center lg:flex-row flex-col lg:gap-10 lg:pt-10 lg:justify-items-start border-b border-b-[#2c2d31] lg:pb-10">
        {/* logo */}
        <div className="E-tutor lg:w-106 flex items-center w-full justify-center gap-5 lg:items-start flex-col lg:gap-10 py-5 lg:px[10px] lg:mt-0 pt-0">
          <div className="flex  lg:gap-[9px]">
            <img
              className=" object-fill w-8.75 lg:w-11.5"
              src="/imgs/logoCap.png"
              alt="logo"
            />
            <h1 className=" font-semibold text-[30px] lg:text-[36.8px] text-[#FFFFFF]">
              E-tutor
            </h1>
          </div>
          <p className="font-normal flex text-center justify-center pb-3 lg:text-start text text-gray-500 text-[14px] lg:leading-5.5 ">
            Aliquam rhoncus ligula est, non pulvinar elit <br />
            convallis nec. Donec mattis odio at.
          </p>
          <div className="flex flex-row gap-3">
            <Link
              to={"https://www.facebook.com/share/1HF3NDvHWZ/"}
              className="flex items-center justify-center w-[46px] bg-[#363B4766] h-[46px] hover:bg-[#FF6636] transition-colors duration-300"
            >
              <FaFacebookF />
            </Link>
            <Link
              to={"https://www.instagram.com/"}
              className="flex items-center justify-center w-[46px] bg-[#363B4766] h-[46px] hover:bg-[#FF6636] transition-colors duration-300"
            >
              <FaInstagram />
            </Link>
            <Link
              to={"https://www.linkedin.com/"}
              className="flex items-center justify-center w-[46px] bg-[#363B4766] h-[46px] hover:bg-[#FF6636] transition-colors duration-300"
            >
              <FaLinkedinIn />
            </Link>
            <Link
              to={"https://x.com/"}
              className="flex items-center justify-center w-[46px] bg-[#363B4766] h-[46px] hover:bg-[#FF6636] transition-colors duration-300"
            >
              <IoLogoTwitter />
            </Link>
            <Link
              to={"https://www.youtube.com/"}
              className="flex items-center justify-center w-[46px] bg-[#363B4766] h-[46px] hover:bg-[#FF6636] transition-colors duration-300"
            >
              <IoLogoYoutube />
            </Link>
          </div>
        </div>

        {/* links */}
        <div className="links flex items-center justify-center p-4 lg:flex-row flex-col ">
          <div className="Top flex pb-5 lg:items-start lg:w-50 text-center lg:text-start items-center w-full justify-center flex-col lg:gap[20px]  ">
            <h1 className=" text-[#FFFFFF] text-[18px]  lg:text-[14px]  text-center lg:text-start font-medium uppercase lg:pb-5">
              Top 4 Category
            </h1>
            {links.map((links) => (
              <div
                key={links.id}
                className=" flex lg:gap-3 w-full flex-col group lg:w-fit lg:pb-1"
              >
                <Link
                  to={links.url}
                  className="text-[#8C94A3]  font-normal text-center lg:text-start text-[14px] hover:border-b-2 hover:border-orange-600  transition duration-100   hover:text-[#FFFFFF] "
                >
                  {links.name}{" "}
                  <span className="text-[#FFFFFF] text-[20px] opacity-0 group-hover:opacity-100 px-1 font-bold">
                    →
                  </span>
                </Link>
              </div>
            ))}
          </div>
          <div className="Quick flex pb-5 lg:items-start w-full text-center lg:text-start lg:w-50 items-center justify-center flex-col lg:gap[20px] ">
            <h1 className=" text-[#FFFFFF]  text-[18px] lg:text-[14px]  text-center lg:text-start font-medium uppercase lg:pb-5">
              Quick links
            </h1>
            {info.map((links) => (
              <div
                key={links.id}
                className=" flex lg:gap-3 w-full flex-col group lg:w-fit lg:pb-1"
              >
                <Link
                  to={links.url}
                  className="text-[#8C94A3]  font-normal text-center lg:text-start text-[14px] hover:border-b-2 hover:border-orange-600  transition duration-100  hover:text-[#FFFFFF]  "
                >
                  {links.name}{" "}
                  <span className="text-[#FFFFFF] text-[20px] opacity-0 group-hover:opacity-100 px-1 font-bold">
                    →
                  </span>
                </Link>
              </div>
            ))}
          </div>
          <div className="Support flex pb-5 lg:items-start text-center w-full lg:w-50 lg:text-start items-center justify-center flex-col lg:gap[20px] ">
            <h1 className=" text-[#FFFFFF] w-full text-[18px] lg:text-[14px]  text-center lg:text-start font-medium uppercase pr-3 lg:pb-5">
              support
            </h1>
            {data.map((links) => (
              <div
                key={links.id}
                className=" flex lg:gap-3 w-full flex-col group lg:w-fit lg:pb-1"
              >
                <Link
                  to={links.url}
                  className="text-[#8C94A3] font-normal text-center lg:text-start text-[14px] hover:border-b-2 hover:border-orange-600  transition duration-100  hover:text-[#FFFFFF]  "
                >
                  {links.name}{" "}
                  <span className="text-[#FFFFFF] text-[20px] opacity-0 group-hover:opacity-100 px-1 font-bold">
                    →
                  </span>
                </Link>
              </div>
            ))}
          </div>

          {/* media */}

          <div className="media flex gap-2 w-full flex-col pl-5 lg:w-50 lg:gap[20px] ">
            <h1 className="text-[#FFFFFF] text-[14px] font-medium uppercase pb-5">
              Downlaod our app
            </h1>
            <div>
              <img src="/imgs/apple.png" />
            </div>

            <div>
              <img src="/imgs/android.png" />
            </div>
          </div>
        </div>
      </div>

      {/* Third section */}
      <div className="Edu flex items-center gap-5 justify-center w-full lg:justify-between lg:flex-row flex-col ">
        <p className="text-center ">
          
          @ 2021 - Eduflex. Designed by <span>Templatecookie</span>. All rights
          reserved
        </p>

        <LanguageSelect />
      </div>
    </>
  );
};

export default BottomFooterSection;
