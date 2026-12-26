import { useLanguage } from "../i18n/useLanguage";
import hskLevels from "../data/hskLevels";
import BounceCard from "../components/BounceCard";
import PinyinText from "../components/PinyinText";
import "./home.css";

const cardPatternStyle = {
  position: "absolute",
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  opacity: 0.08,
  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
};

export default function Home() {
  const { t, language } = useLanguage();
  return (
    <main className="home-page">
      <header className="home-hero fade-in-up">
        <div className="home-title">
          <h1><PinyinText>汉语水平考试</PinyinText></h1>
          <p>{t("Chinese Proficiency Test")}</p>
        </div>
        <p className="home-intro">
          <PinyinText>选择你的学习等级，开始你的中文之旅</PinyinText>
          <span>{t("Choose your level and start your Chinese journey")}</span>
        </p>
      </header>

      <section className="home-levels" aria-labelledby="home-levels-title">
        <h2 id="home-levels-title" className="home-divider">
          <PinyinText>学习等级</PinyinText>{t(" Levels")}</h2>
        <div className="home-grid">
          {hskLevels.map((level, index) => (
            <BounceCard key={level.id} to={`/hsk/${level.id}`} delay={index}
              style={{ background: "var(--white)", borderRadius: "var(--radius-md)",
                "--level-color": level.color,
                overflow: "hidden", boxShadow: "var(--shadow-md)",
                border: "1px solid rgba(212, 160, 23, 0.15)" }}>
              <div className="home-card-top">
                <div style={cardPatternStyle} aria-hidden="true" />
                <span className="home-card-number" aria-hidden="true">{level.number || level.id}</span>
                <h3 className="home-card-title"><PinyinText>{level.titleZh}</PinyinText></h3>
                <p className="home-card-subtitle">{t(level.titleEn)}</p>
              </div>
              <div className="home-card-bottom">
                <div className="home-card-description">
                  <p><PinyinText>{level.descZh}</PinyinText></p>
                  <p>{t(level.descEn)}</p>
                </div>
                <span className="home-card-arrow" aria-hidden="true">➜</span>
              </div>
            </BounceCard>
          ))}
        </div>
      </section>
      <section className="home-tools" aria-label={language === "vi" ? "Công cụ cho giáo viên" : "Teacher tools"}>
        <BounceCard to="/story" delay={6}
          style={{ background: "var(--white)", borderRadius: "var(--radius-md)",
            "--level-color": "#A43A57", overflow: "hidden", boxShadow: "var(--shadow-md)",
            border: "1px solid rgba(212, 160, 23, 0.15)" }}>
          <div className="home-card-top">
            <div style={cardPatternStyle} aria-hidden="true" />
            <span className="home-card-number" aria-hidden="true">书</span>
            <h3 className="home-card-title"><PinyinText>故事阅读</PinyinText></h3>
            <p className="home-card-subtitle">{language === "vi" ? "Đọc truyện HSK" : "HSK Stories"}</p>
          </div>
          <div className="home-card-bottom">
            <div className="home-card-description">
              <p><PinyinText>阅读与听故事</PinyinText></p>
              <p>{language === "vi" ? "Đọc · Tra từ · Luyện nghe" : "Read · Explore words · Listen"}</p>
            </div>
            <span className="home-card-arrow" aria-hidden="true">➜</span>
          </div>
        </BounceCard>
        <BounceCard to="/writing-worksheet" delay={7}
          style={{ background: "var(--white)", borderRadius: "var(--radius-md)",
            "--level-color": "#2D6680", overflow: "hidden", boxShadow: "var(--shadow-md)",
            border: "1px solid rgba(212, 160, 23, 0.15)" }}>
          <div className="home-card-top">
            <div style={cardPatternStyle} aria-hidden="true" />
            <span className="home-card-number" aria-hidden="true">✎</span>
            <h3 className="home-card-title"><PinyinText>汉字练习</PinyinText></h3>
            <p className="home-card-subtitle">Writing Worksheet</p>
          </div>
          <div className="home-card-bottom">
            <div className="home-card-description">
              <p><PinyinText>练习写汉字</PinyinText></p>
              <p>{language === "vi" ? "Tạo phiếu luyện viết A4" : "Create A4 writing sheets"}</p>
            </div>
            <span className="home-card-arrow" aria-hidden="true">➜</span>
          </div>
        </BounceCard>
      </section>
    </main>
  );
}
