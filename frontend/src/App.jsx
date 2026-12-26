import Provider from "./app/Provider.jsx";
import { RouterProvider } from "react-router-dom";
import router from "./app/router.jsx";

function App() {
  return(
    <Provider>
      <RouterProvider router={router}/>
    </Provider>
  )
}

export default App;
