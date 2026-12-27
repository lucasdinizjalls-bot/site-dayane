import { renderToString } from "react-dom/server";
import { Noivas } from "./Noivas";

export const html = () => renderToString(<Noivas />);
