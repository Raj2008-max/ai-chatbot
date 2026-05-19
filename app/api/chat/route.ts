import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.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,
});

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: `Reply ONLY in ${body.language} language.

User: ${body.message}`,
        },
      ],
    });

    return Response.json({
      reply: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);

    return Response.json({
      reply: "Something went wrong.",
    });
  }
}