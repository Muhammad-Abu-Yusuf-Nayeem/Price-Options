import "./App.css";
import DaisyNav from "./Components/DaisyNav";
import NavBar from "./Components/NavBar";
import PriceOptions from "./Components/PriceOptions";

function App() {
  return (
    <>
      <NavBar />
      {/* <DaisyNav /> */}
      <h1 className="text-3xl font-bold p-6 bg-amber-500 text-center">
        Price Options
      </h1>
      <PriceOptions></PriceOptions>
    </>
  );
}

export default App;
