import { Link } from "react-router-dom";

const MainButton = ({destination , moreClasses , btnLabel}) => {
  return (
    <Link
      to={destination}
      className={`ml-4 px-6 py-4 bg-firstOrange text-white hover:bg-firstOrange/90 duration-100 inline-block ${moreClasses}`}
    >
      {btnLabel}
    </Link>
  );
};

export default MainButton;
