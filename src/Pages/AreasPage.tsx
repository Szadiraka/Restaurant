import { areaStore } from "../Repositories/AreaRepository";
import { observer } from "mobx-react-lite";
import Header from "../Components/Header";

const CountriesPage = observer(() => {
  return (
    <div>
      <Header />

      <h1 className="text-3xl font-bold  text-center mt-7 text-red-400 italic">
        Кухни мира
      </h1>
      <div className="flex flex-row flex-wrap gap-2 mt-4 justify-left ">
        {areaStore.getallAreas().map((country) => (
          <p
            key={country.name}
            className="flex items-center gap-2 mx-4 min-w-[150px] hover:cursor-pointer hover:bg-blue-50"
          >
            <img
              src={`/flags/${country.name.toLowerCase()}.png`}
              alt="no"
              className="border border-gray-200 "
            />
            {country.name}
          </p>
        ))}
      </div>
    </div>
  );
});

export default CountriesPage;
