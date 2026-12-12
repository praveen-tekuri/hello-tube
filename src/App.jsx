import { Provider } from "react-redux";
import Body from "./components/Body";
import Header from "./components/Header";
import "./styles/main.scss";
import appStore from "./store/appStore";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Main from "./components/Main";
import WatchPage from "./pages/WatchPage";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Body/>,
    children: [
      {
        path: "/",
        element: <Main/>
      },
      {
        path: "/watch",
        element: <WatchPage/>
      }
    ]
  }
])

function App() {
  return (
    <Provider store={appStore}>
      <div className="app">
         <Header/>
         <RouterProvider router={appRouter}/>
      </div>
    </Provider>
  )
}

export default App
