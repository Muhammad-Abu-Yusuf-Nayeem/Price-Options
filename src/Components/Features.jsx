import { FaRegCheckCircle } from "react-icons/fa";

const Features = ({ feature }) => {
  return (
    <div>
      <div>
        <p className="flex items-center">
          <FaRegCheckCircle className="text-green-500 mr-2" />
          {feature}
        </p>
          </div>
          
    </div>
  );
};

export default Features;
