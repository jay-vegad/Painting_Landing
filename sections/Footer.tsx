import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#b4b5a1] py-8 font-sans text-[15px] mb-2 text-[#222] border-t-2 border-[#d4d4cb]">
      <div className="mx-auto flex flex-wrap justify-between items-start px-8">
        <div className="flex-[2_2_0%] min-w-[260px] mb-8">
          <div className="font-medium text-[40px] mb-4">
            Exhibition Information.
          </div>
          <form className="flex items-center max-w-[360px]">
            <input
              type="email"
              placeholder="Place your email address"
              className="py-2 px-3 border-none outline-none rounded-[2px] bg-[#eceee1] text-[#222] text-[20px] flex-1 mr-2 h-8"
            />
            <button
              type="submit"
              className="py-2 px-[22px] h-8 bg-[#22231d] text-white border-none rounded-[2px] text-[15px] cursor-pointer font-medium flex justify-center items-center"
            >
              Submit
            </button>
          </form>
        </div>

        <div className="flex flex-[3_3_0%] justify-end flex-wrap gap-[40px] min-w-[430px] mr-20">
          <ul className="list-none p-0 m-0 min-w-[80px]">
            <li className="mb-[13px]">
              <a
                href="#"
                className="text-[#222] no-underline text-[20px] transition-colors duration-200 hover:text-[#444]"
              >
                About
              </a>
            </li>
            <li className="mb-[13px]">
              <a
                href="#"
                className="text-[#222] no-underline text-[20px] transition-colors duration-200 hover:text-[#444]"
              >
                Our Team
              </a>
            </li>
            <li className="mb-[13px]">
              <a
                href="#"
                className="text-[#222] no-underline text-[20px] transition-colors duration-200 hover:text-[#444]"
              >
                Exhibition
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-[#222] no-underline text-[20px] transition-colors duration-200 hover:text-[#444]"
              >
                Art
              </a>
            </li>
          </ul>
          <ul className="list-none p-0 m-0 min-w-[110px]">
            <li className="mb-[13px]">
              <a
                href="#"
                className="text-[#222] no-underline text-[20px] transition-colors duration-200 hover:text-[#444]"
              >
                Resources
              </a>
            </li>
            <li className="mb-[13px]">
              <a
                href="#"
                className="text-[#222] no-underline text-[20px] transition-colors duration-200 hover:text-[#444]"
              >
                Privacy Policy
              </a>
            </li>
            <li className="mb-[13px]">
              <a
                href="#"
                className="text-[#222] no-underline text-[20px] transition-colors duration-200 hover:text-[#444]"
              >
                FAQ
              </a>
            </li>
            <li>
              <a
                href="#"
                className="text-[#222] no-underline text-[20px] transition-colors duration-200 hover:text-[#444]"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
      {/* Footer Copy */}
      <div className="mt-[35px] text-[12px] text-[#22231d] pl-8">
        © 2024 Ruhumspace.
      </div>
    </footer>
  );
};

export default Footer;
