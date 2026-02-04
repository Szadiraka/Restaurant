import Header from "../Components/Header";
import { useState } from "react";
import { areaStore } from "../Repositories/AreaRepository";
import { categoryStore } from "../Repositories/CategoryReposirory";
import { useEffect } from "react";
import { mealStore } from "../Repositories/MealRepository";
import { GoChevronRight, GoChevronLeft } from "react-icons/go";
import type { MealType, MealCollectionType } from "../Types/MealType";
import Meal from "../Components/Meal";
import { getData } from "../Api/mealApi";

const MealPage = () => {
  useEffect(() => {
    const fetchData = async () => {
      try {
        if (mealStore.isEmpty()) {
          let meals = await getData();
          if (!meals) return;
          let currentCollection = meals.slice(0, 8);
          var collection: MealCollectionType = {
            meals: currentCollection,
            size: meals.length,
            current: 1,
            take: 8,
          };
          setFilteredMeals(meals);
          setPaginMeals(collection);
        } else {
          handleFilter();
        }
      } catch (err) {
        console.log(`ошибка при запросе`, err);
      }
    };

    fetchData();
  }, []);

  const [nameDish, setNameDish] = useState("");
  const [currentArea, setCurrentArea] = useState("");
  const [currentCategory, setCurrentCategory] = useState("");
  const [filteredMeals, setFilteredMeals] = useState<MealType[]>([]);

  const [paginMeals, setPaginMeals] = useState<MealCollectionType>({
    meals: [],
    size: 0,
    current: 1,
    take: 8,
  });

  const handleFilter = async () => {
    let filtredCollection: MealType[] = [];

    if (nameDish !== "") {
      let letter = nameDish.toLowerCase().slice(0, 1);
      let meals = mealStore.getallMeals();
      if (meals.every((meal) => meal.name.toLowerCase().startsWith(letter))) {
        filtredCollection = meals.filter((meal) =>
          meal.name.toLowerCase().includes(nameDish.toLowerCase())
        );
      } else {
        let meals = await getData(letter);
        if (!meals) {
          filtredCollection = [];
        } else {
          filtredCollection = mealStore.getallMeals();
          filtredCollection = filtredCollection.filter((meal) =>
            meal.name.toLowerCase().includes(nameDish.toLowerCase())
          );
        }
      }
    } else {
      filtredCollection = mealStore.getallMeals();
    }

    if (currentCategory !== "")
      filtredCollection = filtredCollection.filter(
        (meal) => meal.category.toLowerCase() === currentCategory.toLowerCase()
      );
    if (currentArea !== "")
      filtredCollection = filtredCollection.filter(
        (meal) => meal.area.toLowerCase() === currentArea.toLowerCase()
      );

    let currentCollection = filtredCollection.slice(0, 8);
    let collection: MealCollectionType = {
      meals: currentCollection,
      size: filtredCollection.length,
      current: 1,
      take: 8,
    };
    console.log(filtredCollection.length);
    setFilteredMeals(filtredCollection);
    setPaginMeals(collection);
  };
  const nextPage = () => {
    let skip = paginMeals.current;
    let start = skip * paginMeals.take;
    let end = start + paginMeals.take;
    let currentCollection = filteredMeals.slice(start, end);

    let collection: MealCollectionType = {
      meals: currentCollection,
      size: filteredMeals.length,
      current: paginMeals.current + 1,
      take: 8,
    };
    setPaginMeals(collection);
  };
  const prevPage = () => {
    let skip = paginMeals.current - 1 === 1 ? 0 : paginMeals.current - 2;
    let start = skip * paginMeals.take;
    let end = start + paginMeals.take;
    let currentCollection = filteredMeals.slice(start, end);

    let collection: MealCollectionType = {
      meals: currentCollection,
      size: filteredMeals.length,
      current: paginMeals.current - 1,
      take: 8,
    };
    setPaginMeals(collection);
  };

  return (
    <div className="h-4/5  border-b border-gray-300 pb-4 shadow-2xl ">
      <Header />
      <div className="max-h-3/4 overflow-y-auto mb-3">
        {/* filter */}
        <div className="p-2">
          <h2 className="text-3xl text-center mt-4">Фільтр пошуку</h2>
          <div className="flex justify-start flex-wrap gap-4">
            <div className=" md:my-2 min-w-full md:min-w-1/3 flex justify-between items-center">
              <label className="pr-2" htmlFor="name">
                По назві:
              </label>
              <input
                name="name"
                className="border border-gray-300 focus:outline-none rounded-lg px-3 py-1 text-lg shadow-sm focus:ring focus:ring-indigo-200"
                type="text"
                placeholder="Введіть назву блюда"
                defaultValue={nameDish}
                onChange={(e) => setNameDish(e.target.value)}
              />
            </div>
            <div className=" md:my-2 min-w-full md:min-w-1/3 flex justify-between items-center">
              <label className="" htmlFor="area">
                По кухні:
              </label>
              <select
                value={currentArea}
                onChange={(e) => setCurrentArea(e.target.value)}
                name="area"
                className="border border-gray-300 focus:outline-none rounded-lg px-3 py-1 text-lg shadow-sm focus:ring focus:ring-indigo-200"
              >
                <option value={""}>Всі кухні</option>
                {areaStore.getallAreas().map((area) => (
                  <option key={area.name} value={area.name}>
                    {area.name}
                  </option>
                ))}
              </select>
            </div>
            <div className=" md:my-2 min-w-full md:min-w-1/3 flex justify-between items-center">
              <label className="" htmlFor="area">
                По категорії:
              </label>
              <select
                value={currentCategory}
                onChange={(e) => setCurrentCategory(e.target.value)}
                name="area"
                className="border border-gray-300 focus:outline-none rounded-lg px-3 py-1 text-lg shadow-sm focus:ring focus:ring-indigo-200"
              >
                <option value={""}>Всі категорії</option>
                {categoryStore.getallCategories().map((category) => (
                  <option key={category.id} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button
            onClick={handleFilter}
            className="px-4 py-2 border border-gray-300 rounded-lg bg-green-100 hover:bg-green-200 hover:cursor-pointer font-bold"
          >
            Застосувати
          </button>
        </div>
        <hr className="my-4 text-gray-200" />
        {/* meals */}
        <div className="flex flex-wrap justify-around gap-3 mb-3 max-h-[60vh]">
          {paginMeals.meals.map((meal) => (
            <Meal key={meal.id} meal={meal} />
          ))}
        </div>
      </div>

      {/* pagination */}
      <div className=" flex flex-row justify-center gap-3">
        {paginMeals.current > 1 && (
          <button
            onClick={prevPage}
            className="border border-gray-300 px-3  py-2 rounded-lg hover:cursor-pointer hover:bg-green-300"
          >
            <GoChevronLeft />
          </button>
        )}

        <button className="border border-gray-300 px-4  py-2 rounded-lg hover:cursor-pointer ">
          {paginMeals.current}
        </button>

        {paginMeals.current < Math.ceil(paginMeals.size / paginMeals.take) && (
          <button
            onClick={nextPage}
            className="border border-gray-300 px-3  py-2 rounded-lg hover:cursor-pointer hover:bg-green-300"
          >
            <GoChevronRight />
          </button>
        )}
      </div>
    </div>
  );
};

export default MealPage;
