import { Provider } from "react-redux";
import Body from "./components/Body";
import Header from "./components/Header";
import "./styles/main.scss";
import appStore from "./store/appStore";

function App() {
  return (
    <Provider store={appStore}>
      <div className="app">
          <Header/>
          <Body/>
      </div>
    </Provider>
  )
}

export default App
