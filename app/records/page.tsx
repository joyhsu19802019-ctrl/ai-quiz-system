"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type AnswerRecord = {
  id: number;
  student_name: string;
  question_title: string;
  answer: string;
  score: number;
  feedback: string;
  created_at: string;
};

export default function RecordsPage() {
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const [message, setMessage] = useState("資料讀取中...");

  async function fetchRecords() {
    const { data, error } = await supabase
      .from("answers")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      setMessage("資料讀取失敗：" + error.message);
      return;
    }

    if (!data || data.length === 0) {
      setRecords([]);
      setMessage("目前還沒有學生作答紀錄。");
      return;
    }

    setRecords(data);
    setMessage("");
  }

  useEffect(() => {
    fetchRecords();
  }, []);

  async function handleDeleteRecord(id: number) {
    const confirmDelete = window.confirm("確定要刪除這筆作答紀錄嗎？");

    if (!confirmDelete) {
      return;
    }

    const { error } = await supabase
      .from("answers")
      .delete()
      .eq("id", id);

    if (error) {
      setMessage("紀錄刪除失敗：" + error.message);
      return;
    }

    setMessage("作答紀錄已刪除。");
    fetchRecords();
  }

  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>學生作答紀錄</h1>

      <p>老師可以在這裡查看與刪除學生答案、分數與評語。</p>

      <button
        onClick={fetchRecords}
        style={{
          padding: "10px 18px",
          fontSize: "16px",
          marginRight: "12px",
          marginBottom: "20px",
        }}
      >
        重新整理資料
      </button>

      <a href="/student">
        <button
          style={{
            padding: "10px 18px",
            fontSize: "16px",
            marginRight: "12px",
          }}
        >
          回學生測驗頁
        </button>
      </a>

      <a href="/">
        <button style={{ padding: "10px 18px", fontSize: "16px" }}>
          回首頁
        </button>
      </a>

      <hr />

      {message && <p style={{ fontSize: "18px" }}>{message}</p>}

      {records.length > 0 && (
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
              <th>學生姓名</th>
              <th>題目</th>
              <th>學生答案</th>
              <th>分數</th>
              <th>AI 評語</th>
              <th>建立時間</th>
              <th>操作</th>
            </tr>
          </thead>

          <tbody>
            {records.map((record) => (
              <tr key={record.id}>
                <td>{record.id}</td>
                <td>{record.student_name}</td>
                <td>{record.question_title}</td>
                <td>{record.answer}</td>
                <td>{record.score}</td>
                <td>{record.feedback}</td>
                <td>{record.created_at}</td>
                <td>
                  <button
                    onClick={() => handleDeleteRecord(record.id)}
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
    </main>
  );
}