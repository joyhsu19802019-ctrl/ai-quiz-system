"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Question = {
  id: number;
  title: string;
  content: string;
  created_at: string;
};

export default function TeacherPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);

  async function fetchQuestions() {
    const { data, error } = await supabase
      .from("questions")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      setMessage("題目讀取失敗：" + error.message);
      return;
    }

    setQuestions(data || []);
  }

  useEffect(() => {
    fetchQuestions();
  }, []);

  async function handleAddQuestion() {
    if (title.trim() === "") {
      setMessage("請輸入題目標題。");
      return;
    }

    if (content.trim() === "") {
      setMessage("請輸入題目內容。");
      return;
    }

    const { error } = await supabase.from("questions").insert([
      {
        title: title,
        content: content,
      },
    ]);

    if (error) {
      setMessage("題目新增失敗：" + error.message);
      return;
    }

    setMessage("題目已成功新增到 Supabase！");
    setTitle("");
    setContent("");
    fetchQuestions();
  }

  async function handleDeleteQuestion(id: number) {
    const confirmDelete = window.confirm("確定要刪除這一題嗎？");

    if (!confirmDelete) {
      return;
    }

    const { error } = await supabase
      .from("questions")
      .delete()
      .eq("id", id);

    if (error) {
      setMessage("題目刪除失敗：" + error.message);
      return;
    }

    setMessage("題目已成功刪除。");
    fetchQuestions();
  }

  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>老師管理頁</h1>

      <p>老師可以在這裡新增、查看與刪除測驗題目。</p>

      <hr />

      <h2>新增題目</h2>

      <label>題目標題</label>
      <br />
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="例如：植物與昆蟲"
        style={{
          width: "100%",
          fontSize: "18px",
          padding: "10px",
          marginTop: "8px",
          marginBottom: "20px",
        }}
      />

      <label>題目內容</label>
      <br />
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="請輸入完整題目內容"
        style={{
          width: "100%",
          height: "160px",
          fontSize: "18px",
          padding: "12px",
          marginTop: "8px",
        }}
      />

      <br />
      <br />

      <button
        onClick={handleAddQuestion}
        style={{
          padding: "12px 20px",
          fontSize: "18px",
          marginRight: "12px",
        }}
      >
        新增題目
      </button>

      <button
        onClick={fetchQuestions}
        style={{
          padding: "12px 20px",
          fontSize: "18px",
          marginRight: "12px",
        }}
      >
        重新整理題目
      </button>

      <a href="/student">
        <button
          style={{
            padding: "12px 20px",
            fontSize: "18px",
            marginRight: "12px",
          }}
        >
          查看學生測驗頁
        </button>
      </a>

      <a href="/records">
        <button style={{ padding: "12px 20px", fontSize: "18px" }}>
          查看作答紀錄
        </button>
      </a>

      {message && (
        <div
          style={{
            marginTop: "30px",
            padding: "20px",
            border: "1px solid #999",
            borderRadius: "8px",
            backgroundColor: "#f5f5f5",
            fontSize: "18px",
          }}
        >
          {message}
        </div>
      )}

      <hr style={{ marginTop: "40px" }} />

      <h2>已新增題目清單</h2>

      {questions.length === 0 ? (
        <p>目前還沒有題目。</p>
      ) : (
        <table
          border={1}
          cellPadding={10}
          style={{
            borderCollapse: "collapse",
            width: "100%",
            fontSize: "16px",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "#f0f0f0" }}>
              <th>ID</th>
              <th>題目標題</th>
              <th>題目內容</th>
              <th>操作</th>
            </tr>
          </thead>

          <tbody>
            {questions.map((question) => (
              <tr key={question.id}>
                <td>{question.id}</td>
                <td>{question.title}</td>
                <td>{question.content}</td>
                <td>
                  <button
                    onClick={() => handleDeleteQuestion(question.id)}
                    style={{
                      padding: "8px 12px",
                      fontSize: "14px",
                      backgroundColor: "#ffdddd",
                      border: "1px solid #cc0000",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    刪除
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <br />
      <br />

      <a href="/">
        <button style={{ padding: "10px 18px", fontSize: "16px" }}>
          回首頁
        </button>
      </a>
    </main>
  );
}