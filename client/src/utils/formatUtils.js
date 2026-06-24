/**
 * Cleans strings by removing markdown symbols, internal labels, and extra whitespace.
 * @param {string} text - The string to clean.
 * @returns {string} - The cleaned string.
 */
export const cleanResponse = (text) => {
  if (!text) return "";

  return text
    // 1. Remove internal labels/prefixes
    .replace(/📘 Knowledge Based Answer:\s*/gi, "")
    .replace(/🤖 AI Generated Answer:\s*/gi, "")
    .replace(/\[AI Powered\]\s*/gi, "")
    .replace(/🤖 AI Generated Suggestion\s*/gi, "")
    
    // 2. Remove Markdown bold/italic symbols (**text**, *text*, __text__, _text_)
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")
    .replace(/__/g, "")
    .replace(/_/g, "")
    
    // 3. Remove other markdown-like symbols if any
    .replace(/###\s*/g, "")
    .replace(/##\s*/g, "")
    .replace(/#\s*/g, "")
    
    // 4. Trim and clean up whitespace
    .trim()
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .join('\n');
};
