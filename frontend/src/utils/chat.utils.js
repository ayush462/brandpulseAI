export const normalizeMessageContent = (content) => {

  if (content == null) {

    return {
      answer: "",
      summary: "",
      recommendations: [],
      followUpQuestions: [],
    };

  }


  let parsed = content;


  // Parse serialized JSON from PostgreSQL

  if (typeof content === "string") {

    try {

      parsed = JSON.parse(content);

    } catch {

      parsed = content;

    }

  }


  // Normal text response

  if (typeof parsed === "string") {

    return {

      answer: parsed,

      summary: "",

      recommendations: [],

      followUpQuestions: [],

    };

  }


  // Structured AI response

  if (parsed && typeof parsed === "object") {

    return {

      answer:
        parsed.answer ??
        parsed.content ??
        parsed.message ??
        "",

      summary:
        parsed.summary ?? "",

      recommendations:
        Array.isArray(parsed.recommendations)
          ? parsed.recommendations
          : [],

      followUpQuestions:
        Array.isArray(parsed.followUpQuestions)
          ? parsed.followUpQuestions
          : [],

    };

  }


  return {

    answer: String(content),

    summary: "",

    recommendations: [],

    followUpQuestions: [],

  };

};