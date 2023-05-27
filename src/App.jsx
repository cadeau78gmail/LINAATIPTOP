import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Services from "./pages/Services";
import Projects from "./pages/Projects";
import Resources from "./pages/Resources";
import ContactUs from "./pages/ContactUs";
import Shared from "./components/common/Shared";
import  "./App.scss"
import SmoothScroll from "./helpers/SmothScroll";

const routes = [
  {
    path: "/",
    element: <Shared />,
    children: [
      { path: "/", element: <Home />, index: true },
      { path: "about-us", element: <AboutUs /> },
      { path: "services", element: <Services /> },
      // { path: "projects", element: <Projects /> },
      { path: "resources", element: <Resources /> },
      { path: "contact-us", element: <ContactUs /> },
      { path: "*", element: <h1>Error page is here</h1> },
    ],
  },
];

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {routes.map((route, index) => (
          <Route key={index} path={route.path} element={route.element}>
            {route.children.map((childRoute, childIndex) => (
              <Route
                key={childIndex}
                path={childRoute.path}
                element={childRoute.element}
                index={childRoute.index}
              />
            ))}
          </Route>
        ))}
        
      </Routes>
      <SmoothScroll/>
    </BrowserRouter>
  );
}

export default App;
