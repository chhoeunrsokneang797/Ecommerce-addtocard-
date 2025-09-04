import React from "react";
import { Link } from "react-router-dom";
import { IoMdArrowForward, } from "react-icons/io";
import { FiTrash2 } from "react-icons/fi";
import { sidebarContext } from "./../contexts/SidbarContext";
import { useContext } from "react";
import { CartContext } from "./../contexts/CartContext";
// import CartItem from '../../contexts/CartItem';
import CartItem from "./CartItem";

const SideBar = () => {
  const { isOpen, handleClose } = useContext(sidebarContext);
  const { cart, clearCart ,total} = useContext(CartContext);
  // console.log(useContext(CartContext));
  return (
    <div
      className={`${isOpen ? "right-0" : "-right-full"}   w-full bg-white fixed
    top-0 h-full shadow-2xl md:w-[30vw] xl:max-w[30vw] transition-all
    duration-300 z-20 px-4 lg:px-[30px]`}
    >
      <div className="flex items-center justify-between py-6 border-b">
        <div className="uppercase text-sm font-semibold">Shopping Bag (0)</div>
        {/* icon */}
        <div
          onClick={handleClose}
          className="cursor-pointer w-8 h-8 flex
      justify-center items-center"
        >
          <IoMdArrowForward className="text-2xl" />
        </div>
      </div>
      <div className="flex flex-col gap-y-2 h-[520px] overflow-y-auto overflow-hidden border-b">
        {/* Item cart */}
        {cart.map((item) => {
          return <CartItem item={item} key={item.id} />;
        })}
      </div>
      <div className="flex flex-col gap-y-3 py-4 mt-4">
        <div className="flex w-full justify-between items-center">
          {/* // total */}
          <div className="uppercase font-medium">
            <span className="mr-2">Total:</span>$ {parseFloat(total).toFixed(2)}
          </div>
          {/* // clear cart  items */}
          <div
            onClick={clearCart}
            className="cursor-pointer py-4 bg-red-500 text-white w-12 h-12 flex justify-center items-center text-xl"
          >
            <FiTrash2 />
          </div>
        </div>
        <Link to={'/'} className="bg-gray-200 flex p-4 justify-end
        items-center text-center text-pretty w-full font-medium">
        View cart
        </Link>
        <Link className="bg-blue-500 flex p-4 justify-end
        items-center text-white w-full font-medium">Checkout</Link>
      </div>
    </div>
  );
};

export default SideBar;
