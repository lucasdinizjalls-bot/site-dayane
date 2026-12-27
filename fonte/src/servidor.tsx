import { renderToString } from "react-dom/server";
import { Pagina } from "./Pagina";

export const html = () => renderToString(<Pagina />);
