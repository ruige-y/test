const express = require('express');
const cors = require('cors');
const axios = require('axios');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// 你的 API Key
const API_KEY = '09b8694b5646417c9dc303f699d407b3.JTKHWNVVw9P7rKe5';

app.post('/api/ask', async (req, res) => {
  try {
    const { question } = req.body;

    const response = await axios.post(
      'https://open.bigmodel.cn/api/paas/v4/chat/completions',
      {
        model: "glm-4-flash",
        messages: [
          {
            role: "system",
            content: "你是物理助教，专业回答迈克尔逊干涉仪相关问题，简洁准确。"
          },
          { role: "user", content: question }
        ]
      },
      {
        headers: {
          "Authorization": `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const answer = response.data.choices[0].message.content;
    res.json({ answer });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI 服务异常" });
  }
});

app.listen(3666, () => {
  console.log("服务启动：http://localhost:3666");
});