import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { localizePath, useCopy, useLang } from "@/i18n";

const copy = {
  en: { message: "Oops! Page not found", back: "Return to Home" },
  pt: { message: "Página não encontrada", back: "Voltar ao início" },
};

const NotFound = () => {
  const location = useLocation();
  const t = useCopy(copy);
  const lang = useLang();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-4">{t.message}</p>
        <a href={localizePath("/", lang)} className="text-blue-500 hover:text-blue-700 underline">
          {t.back}
        </a>
      </div>
    </div>
  );
};

export default NotFound;
