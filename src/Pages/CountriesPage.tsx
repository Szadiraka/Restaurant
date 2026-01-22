import { useNavigate } from "react-router-dom";

const CountriesPage = () => {
  const nav = useNavigate();

  return (
    <div>
      <h1 className="text-3xl font-bold underline text-center mt-7 text-red-400 italic">
        Countries
      </h1>
      <button
        className="px-4 py-2 bg-blue-500 text-white hover:bg-blue-600 hover:cursor-pointer 
        rounded-2xl rounded-2xl ml-3"
        onClick={() => nav("/")}
      >
        Back
      </button>
    </div>
  );
};

export default CountriesPage;
