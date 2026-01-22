import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const nav = useNavigate();
  return (
    <>
      <h1 className="text-3xl font-bold underline text-center mt-7 text-red-400 italic">
        Hello world
      </h1>
      <button
        className="px-4 py-2 bg-blue-500 text-white hover:bg-blue-600 hover:cursor-pointer rounded-2xl ml-3"
        onClick={() => nav("/Countries")}
      >
        Countries
      </button>
    </>
  );
};

export default HomePage;
