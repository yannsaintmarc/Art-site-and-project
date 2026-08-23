import { Navigate, Outlet, useParams } from "react-router-dom";

export default function LangLayout() {
    const { lang } = useParams();

    if (lang !== "fr" && lang !== "en") {
        return <Navigate to="/fr" replace />;
    }

    return <Outlet />;
}
