import Carousel from "../Components/Carousel";
import Header from "../Components/Header";

const HomePage = () => {
  return (
    <div className="h-screen bg-gray-50">
      <Header />
      <h1 className="text-3xl font-bold text-center mt-7 text-green-400 italic">
        Закажите вкус мира прямо к себе домой
      </h1>
      <div className="border-b border-gray-200 py-4 gap-2  shadow-2xl shadow-gray-100">
        <p className="text-2xl py-2">
          Мы — сервис доставки готовых блюд, который превращает обычный день в
          гастрономическое приключение. У нас вы найдёте огромный выбор
          вкуснейших блюд со всего света — от классики европейской кухни до
          экзотики Азии и Латинской Америки.
        </p>
        <Carousel />
        <p className="text-xl">
          <span className="text-3xl mx-3">🥢</span> Азиатские шедевры — роллы,
          воки, супы с насыщенным вкусом.
        </p>
        <p className="text-xl">
          <span className="text-3xl mx-3">🍕</span> Европейские хиты — пицца,
          паста, изысканные закуски.
        </p>
        <p className="text-xl">
          <span className="text-3xl mx-3">🌮</span>
          Латиноамериканские деликатесы — тако, буррито, пряные соусы.
        </p>
        <p className="text-xl">
          <span className="text-3xl mx-3"> 🥗</span>
          Здоровое питание — свежие салаты, лёгкие завтраки, полезные блюда{" "}
        </p>
        <p className="text-xl my-3">
          Мы готовим так, чтобы каждый заказ радовал вкусом и качеством. Вам
          остаётся только выбрать — а мы позаботимся о том, чтобы еда приехала
          быстро, горячей и аппетитной.
        </p>
        <p className="text-xl">
          <span className="text-3xl mx-3"> 🚀</span>
          Просто, удобно и вкусно: выбирайте блюда онлайн, оформляйте заказ за
          пару кликов и наслаждайтесь кулинарным разнообразием без лишних
          хлопот.
        </p>
      </div>
    </div>
  );
};

export default HomePage;
