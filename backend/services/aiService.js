const Groq = require("groq-sdk");
require("dotenv").config();

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function generateMedicalSummary(reportText) {
  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: `
You are a medical AI assistant helping doctors analyze patient reports.
Analyze the following medical report and provide a structured response with these exact sections:

1. KEY FINDINGS
List all abnormal values, unusual results, or notable data points. For each finding, briefly explain what it may indicate clinically.

2. RISK LEVEL
State: Low / Medium / High
Provide a clear reason for this risk classification based on the findings.

3. RECOMMENDATIONS
List specific actions the doctor should consider — follow-up tests, specialist referrals, lifestyle changes, or treatment considerations.

4. PATIENT SUMMARY
Write 3-4 sentences explaining the report in plain English, as if you were speaking directly to the patient (no medical jargon).

Medical Report:
${reportText}
          `
        }
      ],
      max_tokens: 1024,
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.log("GROQ ERROR:", error);
    return error.message;
  }
}

module.exports = generateMedicalSummary;