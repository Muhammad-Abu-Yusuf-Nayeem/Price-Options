import PropTypes from "prop-types";
import Features from "./Features";

const PriceOption = ({ option }) => {
  const { name, price, features } = option;
  return (
    <div className="bg-blue-500 rounded-md p-4 text-white flex flex-col ">
      <h2 className="text-center">
        <span className="text-6xl font-extrabold">{price}</span>
        <span className="text-3xl">/mon</span>
      </h2>
      <h4 className="text-3xl text-center my-8">{name}</h4>
      <div className="flex-grow">
        {features.map((feature, index) => (
          <Features key={index} feature={feature}></Features>
        ))}
      </div>
      <button className="mt-12 bg-green-600 w-full py-2 font-bold rounded-lg hover:bg-green-800 ">
        Buy Now
      </button>
    </div>
  );
};
PriceOption.prototypes = {
  option: PropTypes.object,
};
export default PriceOption;
