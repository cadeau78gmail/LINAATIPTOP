import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Services from "./pages/Services";
import Resources from "./pages/Resources";
import ContactUs from "./pages/ContactUs";
import Shared from "./components/common/Shared";
import "./App.scss";
import SmoothScroll from "./helpers/SmoothScroll";

const routes = [
  {
    path: "/",
    element: <Shared />,
    children: [
      { path: "/", element: <Home />, index: true },
      { path: "about-us", element: <AboutUs /> },
      { path: "services", element: <Services /> },
      { path: "resources", element: <Resources /> },
      { path: "contact-us", element: <ContactUs /> },
      { path: "*", element: <h1>Error page is here</h1> },
    ],
  },
];

const transition = {
  initial: {
    opacity: 0,
    y: -100,
    scale: 1,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
  exit: {
    opacity: 0,
    y: 100, // Update the value to -100 (or a negative value) for left to right animation
    scale: 1,
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
};

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.key}>
        {routes.map((route, index) => (
          <Route key={index} path={route.path} element={route.element}>
            {route.children.map((childRoute, childIndex) => (
              <Route
                key={childIndex}
                path={childRoute.path}
                element={
                  <motion.div
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    variants={transition}
                  >
                    {childRoute.element}
                  </motion.div>
                }
                index={childRoute.index}
              />
            ))}
          </Route>
        ))}
      </Routes>
    </AnimatePresence>
  );
}


function App() {
  return (
    <BrowserRouter>
      <SmoothScroll />
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

export default App;
