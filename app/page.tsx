import Link from "next/link";

export default function HomePage() {
  return (
    <main className="site-shell">
      <section className="hero-panel">
        <div className="badge-clue">CASE FILE / AI QUIZ SYSTEM</div>
        <h1 className="title-main">AI 智慧測驗系統</h1>
        <p className="title-sub">
          在昏黃路燈與雨夜街道的氛圍中，展開一場知識推理。
          老師建立題目，學生進行作答，AI 自動判斷答案、給分並提供回饋，
          讓每一次作答都像一次偵探破案。
        </p>

        <div className="btn-row">
          <Link href="/student" className="btn-detective">學生開始測驗</Link>
          <Link href="/teacher" className="btn-detective">老師管理題目</Link>
          <Link href="/records" className="btn-detective">查看作答紀錄</Link>
        </div>
      </section>

      <div className="divider" />

      <section>
        <h2 className="section-title">案件特色</h2>
        <div className="card-grid">
          <div className="paper-card">
            <h3>🕯 AI 自動批改</h3>
            <p>像偵探分析線索一樣，系統會比對學生答案、給出分數與建議。</p>
          </div>

          <div className="paper-card">
            <h3>🧾 老師出題</h3>
            <p>老師可以像建立案件一樣新增題目，整理題庫並管理內容。</p>
          </div>

          <div className="paper-card">
            <h3>🔍 學習紀錄</h3>
            <p>每次作答都會留下紀錄，形成完整的學習線索與回饋報告。</p>
          </div>
        </div>
      </section>
    </main>
  );
}
