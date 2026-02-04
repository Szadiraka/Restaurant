import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "./Pages/HomePage";
import AreasPage from "./Pages/AreasPage";
import { useEffect } from "react";
import type { AreaRequest, AreaType } from "./Types/AreaTypes";
import type { CategoryRequest, CategoryType } from "./Types/CategoryTypes";
import { areaStore } from "./Repositories/AreaRepository";
import { categoryStore } from "./Repositories/CategoryReposirory";
import DishesPage from "./Pages/MealPage";
import BasketPage from "./Pages/BasketPage";

function App() {
  useEffect(() => {
    const fetchData = async () => {
      try {
        const requests: Promise<Response>[] = [];

        if (areaStore.isEmpty()) {
          requests.push(
            fetch("https://www.themealdb.com/api/json/v1/1/list.php?a=list")
          );
        }

        if (categoryStore.isEmpty()) {
          requests.push(
            fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
          );
        }

        const responses = await Promise.all(requests);

        for (const response of responses) {
          if (!response.ok) {
            console.log(`ошибка ${response.status}`);
            continue;
          }

          const data = await response.json();

          // areas
          if ("meals" in data) {
            const areaRequest: AreaRequest[] = data.meals;
            const areas = areaRequest.map<AreaType>((area) => ({
              name: area.strArea,
            }));
            areaStore.updateAreas(areas);
          }

          // categories
          if ("categories" in data) {
            const categoryRequest: CategoryRequest[] = data.categories;
            const categories = categoryRequest.map<CategoryType>(
              (category) => ({
                id: parseInt(category.idCategory),
                name: category.strCategory,
              })
            );
            categoryStore.updateCategories(categories);
          }
        }
      } catch (err) {
        console.log("ошибка запроса", err);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="max-w-[1200px] mx-auto px-2 max-h-screen">
      <BrowserRouter>
        <Routes>
          <Route path="/basket" element={<BasketPage />}></Route>
          <Route path="/dishes" element={<DishesPage />}></Route>
          <Route path="/areas" element={<AreasPage />}></Route>
          <Route path="*" element={<HomePage />}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
