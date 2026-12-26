// Finds every screen in the screens folder, so nobody has to edit this file.
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import { LanguageProvider, useLanguage } from "./language.jsx";
import ChooseLanguage from "./screens/ChooseLanguage.jsx";

const files = import.meta.glob("./screens/*.jsx", { eager: true });
const screens = Object.values(files).filter((file) => file.path);

function ComingSoon() {
  const { t } = useLanguage();
  return <Layout title={t("comingSoon")} back="/" />;
}

function Pages() {
  const { lang } = useLanguage();
  if (!lang) return <ChooseLanguage />;
  return (
    <Routes>
      {screens.map(({ path, default: Screen }) => (
        <Route key={path} path={path} element={<Screen />} />
      ))}
      <Route path="*" element={<ComingSoon />} />
    </Routes>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Pages />
      </BrowserRouter>
    </LanguageProvider>
  );
}
