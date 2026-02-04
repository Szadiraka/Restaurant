import { observer } from "mobx-react-lite";
import Header from "../Components/Header";
import { basket } from "../Repositories/BasketRepository";
import { FiTrash2 } from "react-icons/fi";
import { IoAddCircleSharp, IoRemoveCircleSharp } from "react-icons/io5";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const BasketPage = observer(() => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  const handleClick = () => {
    setShowModal(false);
    basket.cleanAMeals();
    navigate("/dishes");
  };

  const removeItem = (id: number) => {
    basket.removeCountToItem(id);
  };

  const addItem = (id: number) => {
    basket.addCountToItem(id);
  };

  return (
    <div className="h-screen flex flex-col">
      <Header />
      {basket.getTotal() === 0 ? (
        <div className="flex flex-col items-center justify-center bg-gray-50 h-screen">
          <h2 className="text-4xl mb-4">Кошик порожній</h2>
          <p className="text-2xl">Ви нічого не замовили</p>
        </div>
      ) : (
        <div className="p-4 flex flex-col items-center  bg-gray-50 h-screen ">
          <h2 className="text-4xl font-serif italic ">
            Кошик:{" "}
            <span className="text-2xl">{`${basket.getTotal()} товарів`}</span>
          </h2>

          <button
            className="flex flex-row items-center gap-2 m-4 hover:cursor-pointer hover:text-red-600"
            onClick={() => basket.cleanAMeals()}
          >
            <FiTrash2 />
            Видалити всі
          </button>

          {/* meals */}
          {basket.getallMeals().map((item) => (
            <div
              key={item.item.meal.id}
              className="border border-gray-200 w-full xl:w-3/4 rounded-xl mt-2 hover:shadow-md"
            >
              <div className="flex flex-row gap-2 items-center">
                <div>
                  <img
                    className="rounded-xl w-20 h-20 md:w-30 md:h-30"
                    src={item.item.meal.image}
                    alt={item.item.meal.name}
                  />
                </div>
                <div className="flex flex-col w-full p-3">
                  <div className="flex flex-row justify-between">
                    <p className="text-md md:text-lg font-bold">
                      {item.item.meal.name}
                    </p>
                    <div className="text-lg font-bold">
                      {`${item.item.meal.price} ₴`}
                    </div>
                  </div>
                  <div className=" flex justify-between">
                    <div className="flex flex-row gap-2 justify-center border border-gray-300 max-w-28 rounded-md mt-3 ">
                      <button
                        onClick={() => removeItem(item.item.meal.id)}
                        className="text-xl text-green-300 hover: cursor-pointer hover:text-green-500"
                      >
                        <IoRemoveCircleSharp />
                      </button>
                      <p className="px-3 border-l border-r border-gray-300">
                        {item.item.count}
                      </p>
                      <button
                        onClick={() => addItem(item.item.meal.id)}
                        className="text-xl text-blue-300 hover:cursor-pointer hover:text-blue-500"
                      >
                        <IoAddCircleSharp />
                      </button>
                    </div>

                    <button
                      className="flex flex-row items-center gap-2 hover:cursor-pointer hover:text-red-600"
                      onClick={() => basket.deleteItem(item.item.meal.id)}
                    >
                      Видалити
                      <FiTrash2 />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* total */}
          <div className=" text-lg md:text-xl flex flex-row justify-between items-center w-full px-6 pt-8 shadow-xl rounded-2xl mt-2 ">
            <p>Загальна сума: </p>
            <div className="flex flex-row gap-6 items-center">
              <p className=" text-xl md:text-3xl font-bold">{`${basket.getToatalSum()} ₴`}</p>
              <button
                onClick={() => setShowModal(true)}
                className="text-lg md:text-xl font-bold text-green-400 hover:cursor-pointer hover:text-green-600 
                    border border-gray-300 rounded-lg px-2 md:px-4 py-2 mb-2 hover:shadow-md"
              >
                Замовити
              </button>
            </div>

            {/* modal */}
            {showModal && (
              <div className="top-0  left-0 right-0 bottom-0 bg-black/60 flex justify-center items-center absolute">
                <div className="bg-white rounded-lg w-3/4 h-1/2 flex flex-col justify-center items-center relative">
                  <h2 className="text-2xl md:text-4xl font-bold pb-6">
                    Вітаємо!
                  </h2>
                  <p className="text-lg md:text-2xl my-3">
                    Ваше замовлення прийнято
                  </p>
                  <p className="text-sm md:text-xl text-center mt-3 px-2">
                    Ми зв'яжемося з Вами найближчим часом
                  </p>

                  {/* Close */}
                  <button
                    onClick={handleClick}
                    className="absolute top-2 right-3 text-xl md:text-2xl text-red-600 border border-red-600 rounded-full w-6 h-6 md:w-8 md:h-8 flex justify-center items-center hover: cursor-pointer"
                  >
                    X
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
});

export default BasketPage;
