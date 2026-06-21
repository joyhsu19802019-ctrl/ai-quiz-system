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

    let score = 60;
let aiFeedback = "你的答案已收到。";

if (answer.includes("花蜜")) {
  score += 15;
  aiFeedback += " 有提到花蜜，方向正確。";
}

if (answer.includes("傳粉") || answer.includes("授粉")) {
  score += 15;
  aiFeedback += " 有提到傳粉或授粉，內容更完整。";
}

if (answer.includes("幫助植物") || answer.includes("幫助花")) {
  score += 10;
  aiFeedback += " 有說明蜜蜂與植物之間的關係。";
}

if (answer.length < 10) {
  score = 40;
  aiFeedback = "答案太短，建議補充原因與例子。";
}

if (score > 100) {
  score = 100;
}

const { error } = await supabase.from("answers").insert([
  {
    student_name: studentName,
    question_title: selectedQuestion.title,
    answer: answer,
    score: score,
    feedback: aiFeedback,
  },
]);
    if (error) {
      setMessage("資料儲存失敗：" + error.message);
      return;
    }

    setMessage("答案已送出！資料已成功存進 Supabase。");
    setStudentName("");
    setAnswer("");
  }

  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>學生測驗頁</h1>

      <p>請選擇題目，輸入姓名後作答。</p>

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
        送出答案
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