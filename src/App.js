import Expenses from "./pages/Expenses";
import Root from "./pages/Root";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";
import Add from "./pages/Add";
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Root />}>
      <Route index element={<Expenses/>}/>
      <Route path="add" element={<Add/>}/>
    </Route>
  )
);

function App() {

  return(
  <RouterProvider router={router} />

  )
}

export default App;
