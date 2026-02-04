import type { MealType } from "../Types/MealType";
import { SlBasket } from "react-icons/sl";
import { useState } from "react";
import { basket } from "../Repositories/BasketRepository";

interface MealProps {
  meal: MealType;
}

const Meal = ({ meal }: MealProps) => {
  const [count, setCount] = useState(1);
  const [show, setShow] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const handleClick = (currentMeal: MealType) => {
    basket.addItem(currentMeal, count);
    setCount(1);
    setShow(true);
    setTimeout(() => setIsVisible(true), 100);
    setTimeout(() => setIsVisible(false), 1000);
    setTimeout(() => setShow(false), 2000);
  };

  const incrementCount = () => {
    if (count > 1) setCount(count - 1);
  };

  const decrementCount = () => {
    setCount(count + 1);
  };

  return (
    <div
      className="flex flex-col items-center border border-gray-200 rounded-2xl p-4 max-w-[250px]
     hover:border-gray-300 hover:shadow-xl  justify-between relative"
    >
      <img src={meal.image} alt="" className="w-full h-auto rounded-2xl" />
      <p className="text-lg font-bold pb-3">{meal.name}</p>
      <div className="flex justify-between items-center w-full px-3">
        <p className="text-2xl font-bold">{meal.price} ₴</p>
        <div className="flex items-center gap-2">
          <div className="flex flex-col border border-gray-200  rounded-xl">
            <button
              onClick={decrementCount}
              className="hover:cursor-pointer hover:bg-green-200 px-2 rounded-t-xl border-b border-gray-200"
            >
              +
            </button>
            <button
              onClick={incrementCount}
              className="hover:cursor-pointer hover:bg-red-200 px-2 rounded-b-xl"
            >
              -
            </button>
          </div>
          <p className=" text-2xl text-cyan-500">{count}</p>
        </div>

        <button
          className="text-2xl text-blue-600 hover:cursor-pointer"
          onClick={() => handleClick(meal)}
        >
          <SlBasket />
        </button>
      </div>

      {/* //---------Modal-------------- */}
      {show && (
        <div
          className={`absolute top-0 right-0 bg-green-400 m-2 text-white p-2 rounded-xl transition-opacity duration-400  ${
            isVisible ? "opacity-100 visible" : "opacity-0 invisible"
          } `}
        >
          {`Добавлено товар ${meal.name} в количестве ${count}`}
        </div>
      )}
    </div>
  );
};

export default Meal;
