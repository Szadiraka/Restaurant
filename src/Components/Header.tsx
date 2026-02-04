import { NavLink } from "react-router-dom";
import { SlBasket } from "react-icons/sl";
import { basket } from "../Repositories/BasketRepository";
import { observer } from "mobx-react-lite";
import { useState } from "react";

const Header = observer(() => {
  const [value, setValue] = useState(1);
  return (
    <div
      className="flex align-center justify-between h-[80px] bg-gray-100 items-center p-4 gap-4
      shadow-lg sticky  top-0 
    "
    >
      <NavLink to="/">
        <img
          src="./logo.png"
          alt="logo"
          className="w-14 h-10 md:w-16 md:h-16 rounded-xl md:rounded-full"
        />
      </NavLink>

      <NavLink
        className={({ isActive }) =>
          isActive
            ? "text-red-400 text-xl md:text-2xl"
            : "text-blue-600 text-xl md:text-2xl"
        }
        to="/areas"
      >
        Кухни мира
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive
            ? "text-green-400 text-xl md:text-2xl"
            : "text-green-600 text-xl md:text-2xl"
        }
        to={"/dishes"}
      >
        Блюда
      </NavLink>
      <div className="flex gap-4 items-center">
        <select
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          className="block  text-gray-500 rounded-lg border border-gray-300 bg-white px-1 md:px-2 py-1 text-lg md:text-xl shadow-sm focus:border-indigo-200 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 hover:cursor-pointer"
        >
          <option value={0}>ua</option>
          <option value={1}>en</option>
        </select>
        <NavLink
          className=" text-xl md:text-3xl text-gray-400 relative"
          to="/basket"
        >
          <SlBasket />
          <span className="absolute top-[-10px] md:top-[-14px] right-[-9px] text-red-500 text-sm md:text-lg font-bold">
            {basket.getTotal()}
          </span>
        </NavLink>
      </div>
    </div>
  );
});

export default Header;
