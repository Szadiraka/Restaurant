import { makeAutoObservable } from "mobx";
import type { BasketType } from "../Types/BasketTypes";
import type { MealType } from "../Types/MealType";

class BasketRepository
{
   
    private items: BasketType[] = [];
    private total: number = 0;


    constructor()
    {
        makeAutoObservable(this);
    } 
 

    getallMeals()
    {
        return this.items;
    }
    getTotal(){
        return this.total;
    }

    getToatalSum(){
        return this.items.reduce((acc, item) => acc + item.item.count*item.item.meal.price, 0);
    }

    updateBaskets(items:BasketType[])
    {
        this.items = items;
        this.total = items.reduce((acc, item) => acc + item.item.count, 0);
    }

    cleanAMeals()
    {
        this.items = [];
        this.total = 0;
    } 
    
    isEmpty(){
        return this.total === 0;
    }

    addItem(meal: MealType, total: number) {
        const curentItem = this.items.find(i=>i.item.meal.id === meal.id) ?? null;
        if(curentItem){
            curentItem.item.count+= total;
        }else{
            this.items.push({item:{meal:meal,count:total}} as BasketType);
        }
        this.total += total;
        
    }

    addCountToItem(id:number){
        const item = this.items.find(i=>i.item.meal.id === id) ?? null;
        if(item){
            item.item.count += 1;
            this.total += 1;
        }
    }

    removeCountToItem(id:number){
        const item = this.items.find(i=>i.item.meal.id === id) ?? null;
        if(item){
            if(item.item.count === 1) return;
            item.item.count -= 1;
            this.total -= 1;
        }
    }

    deleteItem(id:number){
        this.items = this.items.filter(i=>i.item.meal.id !== id);
        this.total = this.items.reduce((acc, item) => acc + item.item.count, 0);
    }
}


export const basket = new BasketRepository();