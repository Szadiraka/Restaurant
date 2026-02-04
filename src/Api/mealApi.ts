import type { MealRequest, MealType } from "../Types/MealType";
import { mealStore } from "../Repositories/MealRepository";

const getData = async (letter: string|null = null): Promise<MealType[] | null> => 
{
  try{
    const response =await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${letter === null ? "a" : letter}`
    );
    if (!response.ok) {
      console.log(`ошибка ${response.status}`);
      return null;
    } else {
      const data = await response.json();
      const mealRequest: MealRequest[] = data.meals;
      const meals = mealRequest.map<MealType>((meal) => ({
        id: Number(meal.idMeal),
        name: meal.strMeal,
        category: meal.strCategory,
        area: meal.strArea,
        image: meal.strMealThumb,
        price: Math.floor(Math.random() * (200 - 40 + 1)) + 40,
      }));
      mealStore.updateMeals(meals);
      return meals;
   }
  } catch(err){
    console.log(`ошибка при запросе`, err);
    return null;
  }
   
};


export {getData};