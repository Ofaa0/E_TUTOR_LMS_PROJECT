import Header from "../components/Header";
import { Outlet } from "react-router-dom";

const FirstLayout = () => {
  return (
    <>
      <div className="w-full h-dvh  bg-white font-inter text-gray-900 overflow-x-hidden">
        <Header />
        <Outlet />
        <div className="w-full h-200 bg-red-600"></div>
      </div>
    </>
  );
};

export default FirstLayout;
