import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import Layout from "./pages/Layout";

// @ts-ignore: allow importing CSS without type declarations
import "./index.css";

const App = () => (
  <BrowserRouter>
    <Layout />
  </BrowserRouter>
);

const root = ReactDOM.createRoot(document.getElementById("app") as HTMLElement);
root.render(<App />);