import { useLocation } from "react-router-dom";

export default function useLang(defaultLang = "fr") {
    const { pathname } = useLocation();
    const m = pathname.match(/^\/(fr|en)(?=\/|$)/);
    return m ? m[1] : defaultLang;
}
