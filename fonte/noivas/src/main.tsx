import { hydrateRoot, createRoot } from "react-dom/client";
import "./estilo.css";
import { Noivas } from "./Noivas";

const el = document.getElementById("site")!;
if (el.firstElementChild) hydrateRoot(el, <Noivas />);
else createRoot(el).render(<Noivas />);
