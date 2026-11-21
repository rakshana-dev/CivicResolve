/**
 * CivicResolve AI Service Gateway (src/services/aiService.js)
 * 
 * This service acts as the single abstraction layer for all AI triage in CivicResolve.
 * 
 * CURRENT IMPLEMENTATION:
 * Uses the offline rule-based demo analyzer (src/services/demoAnalyser.js).
 * 
 * HOW TO SWITCH TO LIVE GEMINI API LATER:
 * 1. Obtain an API Key from Google AI Studio (https://aistudio.google.com).
 * 2. Set VITE_GEMINI_API_KEY in your .env file.
 * 3. Replace the analyzeCivicReport implementation with the Gemini call outlined in the comments below.
 * Notice that the rest of the application (Report Page, AI Analysis Page) will continue
 * working without changing a single line of React code!
 */

import { analyzeWithDemoRules } from './demoAnalyser';

/**
 * Analyze a civic report using AI triage.
 * 
 * @param {Object} formData - { title, description, location, category, imageDataUrl }
 * @param {Array} existingComplaints - list of existing complaints for duplicate detection
 * @returns {Promise<Object>} resolved analysis object
 */
export async function analyzeCivicReport(formData, existingComplaints = []) {
  // Simulate a brief, realistic network latency (600ms) for natural UX feeling
  await new Promise((resolve) => setTimeout(resolve, 600));

  // --- CURRENT DEMO IMPLEMENTATION ---
  return analyzeWithDemoRules(formData, existingComplaints);

  /* 
  // --- FUTURE LIVE GEMINI 2.5 FLASH IMPLEMENTATION ---
  //
  // const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  // if (!apiKey) {
  //   console.warn("No Gemini API key found. Falling back to demo analyzer.");
  //   return analyzeWithDemoRules(formData, existingComplaints);
  // }
  //
  // const prompt = `You are a municipal civic triage officer. Analyze this report:
  // Title: ${formData.title}
  // Description: ${formData.description}
  // Location: ${formData.location}
  // Return a JSON object with:
  // - category: one of ["Roads & Infrastructure", "Sanitation & Waste", "Water Supply", "Street Lighting", "Drainage & Sewerage", "Public Health"]
  // - priority: "Low", "Medium", or "High"
  // - department: Recommended municipal department
  // - impact: Public impact summary
  // - explanation: Justification of classification
  // - confidence: { level: "High" | "Medium" | "Low", score: number, reason: string }`;
  //
  // const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify({
  //     contents: [{ parts: [{ text: prompt }] }],
  //     generationConfig: { responseMimeType: "application/json" }
  //   })
  // });
  // const data = await response.json();
  // const parsed = JSON.parse(data.candidates[0].content.parts[0].text);
  // return { ...parsed, aiSource: "gemini-2.5-flash" };
  */
}
