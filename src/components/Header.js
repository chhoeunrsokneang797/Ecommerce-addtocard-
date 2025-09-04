import React, { useContext, useEffect, useState } from "react";
import { sidebarContext } from "./../contexts/SidbarContext";
import { CartContext } from "../contexts/CartContext";
import { BsBag } from "react-icons/bs";
import { Link } from "react-router-dom";
import Logo from "../assests/Logo T-short.png";
const Header = () => {
  // header states
  const [isActive, setIsActive] = useState(false);
  const { isOpen, setIsOpen } = useContext(sidebarContext);
  const { itemAmount } = useContext(CartContext);

  // event listeners
  useEffect(() => {
    window.addEventListener("scroll", () => {
      window.scrollY > 60 ? setIsActive(true) : setIsActive(false);
    });
  });
  return (
    <div
      className={`${isActive ? "bg-white py-4 shadow-md " : "bg-none py-6"}
      fixed w-full z-10 transition-all `}
    >
      <div className="container mx-auto flex items-center justify-between h-full">
        {/* // Logo */}
        <Link to={"/"}>
          <div>
            <img className="w-[50px]" src={Logo} alt="" />
          </div>
        </Link>

        {/* // cart */}
        <div
          onClick={() => setIsOpen(!isOpen)}
          className="cursor-pointer flex relative
      "
        >
          <BsBag className="text-2xl" />
          <div
            className="bg-red-500 absolute
         -right-2 -bottom-2 text-[12px] w-[18px] h-[18px] text-white
         rounded-full flex justify-center items-center"
          >
            {itemAmount}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
