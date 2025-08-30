import Nav from "./components/nav/Nav";

import "./App.css";
import Name from "./redux/components/Name"; 
import Details from "./redux/components/Details";

function App() {
  return (
    <div className="app">
      <Nav />
      <Name />
      <Details />
      <hr />
      <br />
    </div>
  );
}

export default App;
