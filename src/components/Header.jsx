import { useLanguage } from "../i18n/useLanguage";
import { Link, useLocation } from "react-router-dom";
import PinyinText from "./PinyinText";
import LanguageSwitch from "./LanguageSwitch";

const headerStyle = {
  background: "linear-gradient(135deg, #8B0000 0%, #C41E3A 50%, #8B0000 100%)",
  position: "sticky",
  top: 0,
  zIndex: 100,
  boxShadow: "0 4px 20px rgba(139, 0, 0, 0.3)",
};

const innerStyle = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "16px 24px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: "8px",
};

const logoStyle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
  color: "#FFFFFF",
  textDecoration: "none",
};

const logoCharStyle = {
  fontFamily: "var(--font-serif)",
  fontSize: "clamp(28px, 4vw, 40px)",
  fontWeight: 900,
  color: "#F5D77B",
  textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
  lineHeight: 1,
};

const logoTextStyle = {
  display: "flex",
  flexDirection: "column",
  lineHeight: 1.2,
};

const logoTitleStyle = {
  fontSize: "clamp(20px, 2.5vw, 24px)",
  fontWeight: 700,
  color: "#FFFFFF",
  letterSpacing: "1px",
};

const logoSubStyle = {
  fontSize: "clamp(12px, 1.5vw, 14px)",
  color: "#F5D77B",
  fontWeight: 400,
  letterSpacing: "0.5px",
};

const breadcrumbStyle = {
  color: "rgba(255,255,255,0.7)",
  fontSize: "clamp(20px, 1.5vw, 22px)",
  display: "flex",
  alignItems: "center",
  gap: "8px",
  flexWrap: "wrap",
};

const linkStyle = { color: "#F5D77B", textDecoration: "none" };
const sepStyle = { color: "rgba(255,255,255,0.4)" };
const activeStyle = { color: "#fff" };

const decorBarStyle = {
  height: "4px",
  background: "linear-gradient(90deg, #F5D77B, #D4A017, #F5D77B, #D4A017, #F5D77B)",
};

export default function Header() {
  const { t, language } = useLanguage();
  const location = useLocation();
  const p = location.pathname.split("/").filter(Boolean);

  const crumbs = [];

  if (p[0] === "writing-worksheet") {
    crumbs.push(
      <Link key="home" to="/" style={linkStyle}><PinyinText>首页</PinyinText>{t(" Home")}</Link>,
      <span key="separator" style={sepStyle}>/</span>,
      <span key="worksheet" style={activeStyle}>{language === "vi" ? "Tạo writing worksheet" : "Writing worksheet"}</span>
    );
  }

  if (p[0] === "story") {
    crumbs.push(
      <Link key="home" to="/" style={linkStyle}><PinyinText>首页</PinyinText>{t(" Home")}</Link>,
      <span key="separator" style={sepStyle}>/</span>,
      p.length === 1
        ? <span key="story" style={activeStyle}>{language === "vi" ? "Truyện HSK" : "HSK stories"}</span>
        : <Link key="story" to="/story" style={linkStyle}>{language === "vi" ? "Truyện HSK" : "HSK stories"}</Link>
    );
    if (p[1]) crumbs.push(<span key="level-separator" style={sepStyle}>/</span>,
      p[2] ? <Link key="level" to={`/story/${p[1]}`} style={linkStyle}>HSK {p[1] === "4a" ? "4上" : p[1] === "4b" ? "4下" : p[1]}</Link>
        : <span key="level" style={activeStyle}>HSK {p[1] === "4a" ? "4上" : p[1] === "4b" ? "4下" : p[1]}</span>);
  }

  if (p.length >= 2 && p[0] === "hsk") {
    const level = p[1];
    crumbs.push(
      <Link key="h" to="/" style={linkStyle}><PinyinText>首页</PinyinText>{t(" Home")}</Link>,
      <span key="s0" style={sepStyle}>/</span>
    );

    if (p.length === 2) {
      crumbs.push(<span key="l" style={activeStyle}>{t("HSK ")}{level}</span>);
    } else {
      crumbs.push(
        <Link key="l" to={`/hsk/${level}`} style={linkStyle}>{t("HSK ")}{level}</Link>,
        <span key="s1" style={sepStyle}>/</span>
      );

      const lessonSlug = p[2];
      const m = lessonSlug.match(/lesson-(\d+)/);
      if (m) {
        const num = m[1];
        crumbs.push(<span key="le" style={activeStyle}><PinyinText>第{num}课</PinyinText>{t(" L")}{num}</span>);
      }
    }
  }

  return (
    <header>
      <div style={headerStyle}>
        <div style={innerStyle}>
          <Link to="/" style={logoStyle}>
            <span style={logoCharStyle}><PinyinText>汉</PinyinText></span>
            <div style={logoTextStyle}>
              <span style={logoTitleStyle}>{t("HSK Learning")}</span>
              <span style={logoSubStyle}><PinyinText>汉语水平考试</PinyinText></span>
            </div>
          </Link>
          <div className="header-controls">
            {crumbs.length > 0 && <nav style={breadcrumbStyle}>{crumbs}</nav>}
            <LanguageSwitch />
          </div>
        </div>
      </div>
      <div style={decorBarStyle} />
    </header>
  );
}
