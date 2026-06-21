"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Question = {
  id: number;
  title: string;
  content: string;
  created_at: string;
};

export default function StudentPage() {
  const [studentName, setStudentName] = useState("");
  const [answer, setAnswer] = useState("");
  const [message, setMessage] = useState("");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [selectedQuestionId, setSelectedQuestionId] = useState("");

  async function fetchQuestions() {
    const { data, error } = await supabase
      .from("questions")
      .select("*")
      .order("id", { ascending: false });

    if (error) {
      setMessage("題目讀取失敗：" + error.message);
      return;
    }

    if (!data || data.length === 0) {
      setQuestions([]);
      setMessage("目前沒有題目，請老師先新增題目。");
      return;
    }

    setQuestions(data);
    setSelectedQuestionId(String(data[0].id));
    setMessage("");
  }

  useEffect(() => {
    fetchQuestions();
  }, []);

  const selectedQuestion = questions.find(
    (question) => String(question.id) === selectedQuestionId
  );

  async function handleSubmit() {
    if (!selectedQuestion) {
      setMessage("請先選擇題目。");
      return;
    }

    if (studentName.trim() === "") {
      setMessage("請先輸入學生姓名。");
      return;
    }

    if (answer.trim() === "") {
      setMessage("請先輸入答案。");
      return;
    }

    setMessage("AI 批改中，請稍候...");

    const gradeResponse = await fetch("/api/grade", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        questionTitle: selectedQuestion.title,
        questionContent: selectedQuestion.content,
        studentAnswer: answer,
      }),
    });

    const gradeResult = await gradeResponse.json();

    if (!gradeResponse.ok) {
      setMessage("AI 批改失敗：" + gradeResult.error);
      return;
    }

    const finalFeedback =
      gradeResult.feedback + " 建議：" + gradeResult.suggestion;

    const { error } = await supabase.from("answers").insert([
      {
        student_name: studentName,
        question_title: selectedQuestion.title,
        answer: answer,
        score: gradeResult.score,
        feedback: finalFeedback,
        ai_answer: gradeResult.aiAnswer,
      },
    ]);

    if (error) {
      setMessage("資料儲存失敗：" + error.message);
      return;
    }

    setMessage("答案已送出！AI 已完成批改並給分。");
    setStudentName("");
    setAnswer("");
  }

  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>學生測驗頁</h1>

      <p>請選擇題目，輸入姓名後作答，系統會使用 AI 自動批改。</p>

      <hr />

      <h2>選擇題目</h2>

      {questions.length > 0 ? (
        <select
          value={selectedQuestionId}
          onChange={(e) => setSelectedQuestionId(e.target.value)}
          style={{
            width: "100%",
            fontSize: "18px",
            padding: "10px",
            marginBottom: "20px",
          }}
        >
          {questions.map((question) => (
            <option key={question.id} value={question.id}>
              {question.title}
            </option>
          ))}
        </select>
      ) : (
        <p>目前沒有題目，請老師先新增題目。</p>
      )}

      <h2>學生姓名</h2>

      <input
        value={studentName}
        onChange={(e) => setStudentName(e.target.value)}
        placeholder="請輸入學生姓名"
        style={{
          width: "100%",
          fontSize: "18px",
          padding: "10px",
          marginBottom: "20px",
        }}
      />

      <h2>題目內容</h2>

      {selectedQuestion ? (
        <div
          style={{
            padding: "20px",
            border: "1px solid #999",
            borderRadius: "8px",
            backgroundColor: "#f8f8f8",
            color: "#111827",
            marginBottom: "20px",
          }}
        >
          <h3>{selectedQuestion.title}</h3>
          <p style={{ fontSize: "18px", lineHeight: "1.8" }}>
            {selectedQuestion.content}
          </p>
        </div>
      ) : (
        <p>請先選擇題目。</p>
      )}

      <h2>我的答案</h2>

      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="請在這裡輸入你的答案"
        style={{
          width: "100%",
          height: "160px",
          fontSize: "18px",
          padding: "12px",
        }}
      />

      <br />
      <br />

      <button
        onClick={handleSubmit}
        style={{
          padding: "12px 20px",
          fontSize: "18px",
          marginRight: "12px",
        }}
      >
        送出答案並 AI 批改
      </button>

      <button
        onClick={fetchQuestions}
        style={{
          padding: "12px 20px",
          fontSize: "18px",
          marginRight: "12px",
        }}
      >
        重新讀取題目
      </button>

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
            color: "#111827",
            fontSize: "18px",
          }}
        >
          {message}
        </div>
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