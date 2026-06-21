type GradeResult = {
  score?: number;
  feedback?: string;
  suggestion?: string;
  aiAnswer?: string;
};

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const questionTitle = body.questionTitle;
    const questionContent = body.questionContent;
    const studentAnswer = body.studentAnswer;

    if (!questionTitle || !questionContent || !studentAnswer) {
      return Response.json(
        { error: "缺少題目或學生答案。" },
        { status: 400 }
      );
    }

    if (!process.env.OPENROUTER_API_KEY) {
      return Response.json(
        { error: "尚未設定 OPENROUTER_API_KEY。" },
        { status: 500 }
      );
    }

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://ai-quiz-system-five.vercel.app",
          "X-Title": "AI Quiz System",
        },
        body: JSON.stringify({
          model: "openai/gpt-4o-mini",
          messages: [
            {
              role: "system",
              content:
                "你是一位嚴謹但溫柔的老師，請根據題目與學生答案進行批改。請只回傳 JSON，不要加任何說明文字，不要使用 markdown。",
            },
            {
              role: "user",
              content: `
請批改學生答案。

請只回傳以下 JSON 格式：

{
  "score": 0到100的整數,
  "feedback": "給學生看的具體評語",
  "suggestion": "學生可以如何修改更好",
  "aiAnswer": "完整且適合學生理解的參考答案"
}

題目標題：
${questionTitle}

題目內容：
${questionContent}

學生答案：
${studentAnswer}
              `,
            },
          ],
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return Response.json(
        { error: data.error?.message || "RouterAI 批改失敗。" },
        { status: 500 }
      );
    }

    const text = data.choices?.[0]?.message?.content || "";
    let cleanText = text.trim();

    if (cleanText.startsWith("```json")) {
      cleanText = cleanText.replace("```json", "").replace("```", "").trim();
    }

    if (cleanText.startsWith("```")) {
      cleanText = cleanText.replace("```", "").replace("```", "").trim();
    }

    let result: GradeResult;

    try {
      result = JSON.parse(cleanText) as GradeResult;
    } catch {
      result = {
        score: 80,
        feedback: "AI 已完成判斷，但回傳格式不是標準 JSON。",
        suggestion: "請老師人工確認 AI 評語。",
        aiAnswer: text,
      };
    }

    const safeScore = Math.max(0, Math.min(100, Number(result.score) || 0));

    return Response.json({
      score: safeScore,
      feedback: result.feedback || "AI 已完成批改。",
      suggestion: result.suggestion || "請再補充更完整的理由。",
      aiAnswer: result.aiAnswer || "AI 未提供參考答案。",
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      { error: "AI 批改 API 發生錯誤。" },
      { status: 500 }
    );
  }
}