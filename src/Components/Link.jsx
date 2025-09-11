import PropTypes from "prop-types";

const Link = ({ route }) => {
  return (
    <li className="mr-6 px-6 hover:bg-yellow-400">
      <a href={route.path}>{route.name}</a>
    </li>
  );
};
Link.prototypes = {
    route: PropTypes.object
}
export default Link;
