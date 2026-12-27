import { hydrateRoot, createRoot } from "react-dom/client";
import "./estilo.css";
import { Pagina } from "./Pagina";

const el = document.getElementById("site")!;
if (el.firstElementChild) hydrateRoot(el, <Pagina />);
else createRoot(el).render(<Pagina />);
