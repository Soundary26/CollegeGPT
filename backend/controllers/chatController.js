require("dotenv").config();

const Chat = require("../models/Chat");
const Groq = require("groq-sdk");

const collegeInfo = require("../data/collegeInfo");
const placements = require("../data/placements");
const departments = require("../data/departments");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const saveChat = async (req, res) => {
  try {
    const { userId, question, answer } = req.body;

    const chat = await Chat.create({
      userId,
      question,
      answer,
    });

    res.status(201).json(chat);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getChats = async (req, res) => {
  try {
    const chats = await Chat.find();
    res.json(chats);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const askQuestion = async (req, res) => {
  try {
    const { question } = req.body;

    const q = question.toLowerCase();

    if (q.includes("gitam")) {
      return res.json({
        answer: `GITAM University is located in Bengaluru. Courses offered: ${collegeInfo.courses.join(", ")}`,
      });
    }

    if (q.includes("placement")) {
      return res.json({
        answer: `Highest Package: ${placements.highestPackage}
Average Package: ${placements.averagePackage}
Recruiters: ${placements.recruiters.join(", ")}`,
      });
    }

    if (q.includes("cse")) {
      return res.json({
        answer: departments.cse,
      });
    }

    if (q.includes("ai")) {
      return res.json({
        answer: departments.ai,
      });
    }

    if (q.includes("data science")) {
      return res.json({
        answer: departments.ds,
      });
    }

    const completion = await groq.chat.completions.create({
  messages: [
    {
      role: "system",
      content: `
You are CollegeGPT.

Always answer in this format:

📌 Summary:
(Short summary)

📖 Details:
(Explain in detail)

🎯 Key Points:
- Point 1
- Point 2
- Point 3

✅ Conclusion:
(Final conclusion)
      `,
    },
    {
      role: "user",
      content: question,
    },
  ],
  model: "llama-3.3-70b-versatile",
});

    const answer = completion.choices[0].message.content;

    await Chat.create({
      userId: "student",
      question,
      answer,
    });

    res.json({ answer });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  saveChat,
  getChats,
  askQuestion,
};