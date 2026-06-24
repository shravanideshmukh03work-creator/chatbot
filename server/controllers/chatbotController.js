const axios = require('axios');
const Module = require('../models/Module');
const College = require('../models/College');
const firebaseService = require('../services/firebaseService');

const collegeData = require('../../client/src/data/collegeData.json');

// 3. UPDATED MATCHING LOGIC USING WEBSITE DATA
const getKnowledgeBaseResponse = (normalizedMsg) => {
  if (normalizedMsg.includes('fee')) return collegeData.fees.text;
  if (normalizedMsg.includes('admission') || normalizedMsg.includes('apply') || normalizedMsg.includes('process')) return collegeData.admission.text;
  if (normalizedMsg.includes('course') || normalizedMsg.includes('branch')) return collegeData.courses.text;
  if (normalizedMsg.includes('placement') || normalizedMsg.includes('job') || normalizedMsg.includes('salary')) return collegeData.placement.text;
  if (normalizedMsg.includes('hostel') || normalizedMsg.includes('stay') || normalizedMsg.includes('room')) return collegeData.hostel.text;
  if (normalizedMsg.includes('lab') || normalizedMsg.includes('facility')) return collegeData.labs.text;
  if (normalizedMsg.includes('document') || normalizedMsg.includes('docs')) return collegeData.documents.text;
  return null;
};

const getAIResponse = async (message) => {
  if (!process.env.OPENROUTER_API_KEY) return "Please try again later.";
  try {
    const response = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
      model: 'openai/gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a JNIE College Assistant. Answer ONLY using college-related facts. Keep it short. Do NOT use markdown like ** or *. Provide clean text only.' },
        { role: 'user', content: message },
      ],
    }, {
      headers: { Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}` }
    });
    return response.data.choices[0].message.content;
  } catch (error) {
    return "Please try again later.";
  }
};

exports.chat = async (req, res) => {
  const { message } = req.body;
  if (!message) return res.status(400).json({ reply: 'Message is required.' });

  // STEP 1: Normalize user input
  const rawMsg = message.toLowerCase();
  const normalizedMsg = rawMsg.replace(/\s+/g, '');
  
  let reply = "";
  let isAi = false;

  // STEP 2 & 3: Match keywords and fetch from website data source
  reply = getKnowledgeBaseResponse(normalizedMsg);

  // STEP 4: If NO match found → call AI API
  if (!reply) {
    try {
      console.log("[Chatbot] No match found in website data, using AI fallback...");
      reply = await getAIResponse(message);
      isAi = true;
    } catch (error) {
      reply = "Please try again later.";
    }
  }

  // Final cleaning of the reply
  const cleanReply = reply
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")
    .replace(/__/g, "")
    .replace(/_/g, "")
    .trim();

  if (req.user) {
    const userId = req.user.firebaseUid || req.user.id || 'anonymous';
    firebaseService.saveChat(userId, message, cleanReply);
  }

  res.json({ reply: cleanReply, isAi });
};