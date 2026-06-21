export default function Home() {
  return (
    <main className="ai-page">
      <section className="hero-card">
        <div className="robot-icon">🤖</div>

        <p className="badge">AI Quiz System</p>

        <h1>AI 智慧測驗系統</h1>

        <p className="hero-text">
          讓老師建立題目，學生線上作答，系統自動批改並產生學習回饋。
        </p>

        <div className="button-group">
          <a href="/student" className="ai-button primary">
            學生開始測驗
          </a>

          <a href="/teacher" className="ai-button">
            老師管理題目
          </a>

          <a href="/records" className="ai-button">
            查看作答紀錄
          </a>
        </div>
      </section>

      <section className="feature-grid">
        <div className="feature-card">
          <div className="feature-icon">🧠</div>
          <h2>AI 自動批改</h2>
          <p>依照學生答案中的關鍵概念，自動給出分數與回饋。</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📚</div>
          <h2>老師出題</h2>
          <p>老師可以新增、查看與刪除測驗題目。</p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h2>學習紀錄</h2>
          <p>學生作答後，紀錄會存進 Supabase 資料庫。</p>
        </div>
      </section>
    </main>
  );
}