import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Header from "./Header.jsx";
import Hero from "./hero.jsx";
import Color from "./component/Color";
import Resize from "./component/Resize";
import Container from "./Container.jsx";
import ThemeDesign from "./ThemeDesign.jsx";
import Test from "./Test.jsx";
import PaperCard from "./PaperCard.jsx";
import Table from "./Table.jsx";
import InputForm from "./InputForm.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Header />
    <Hero />
    <Color />
    <Resize />
    <Container />
    <ThemeDesign />
    <PaperCard />
    <Table />
    <InputForm />
    <Test />
  </StrictMode>
);
