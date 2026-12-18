// Albert: AI Academic Advisor (demo)
// Agent loop: demo mode, and live mode that calls the Anthropic Messages API with tool calling.

let ANTHROPIC_API_KEY = '';
let DEMO_MODE = true;

let conversationHistory = [];
let isLoading = false;

async function demoAgent(msg) {
  const hit = DEMO_ANSWERS.find(function (a) { return a.test.test(msg); });
  await new Promise(function (r) { setTimeout(r, 700); });
  if (!hit) return { text: "Demo mode only answers the suggested questions below the message box. To ask something open-ended, choose “Use your own key” at the top right and paste your Anthropic API key.", toolCalls: [] };
  const toolCalls = hit.tools.map(function (t) { executeTool(t[0], t[1]); return { name: t[0], input: t[1] }; });
  return { text: hit.text, toolCalls: toolCalls };
}

async function callAgent(userMessage) {
  if (DEMO_MODE) return demoAgent(userMessage);
  if (!ANTHROPIC_API_KEY || ANTHROPIC_API_KEY.length < 20) {
    return { text: "That key looks incomplete. Choose “Use your own key” at the top right and paste the full Anthropic API key.", toolCalls: [] };
  }
  conversationHistory.push({ role: "user", content: userMessage });
  let toolCallsToShow = [], finalText = "";
  for (let i = 0; i < 5; i++) {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-access": "true" },
      body: JSON.stringify({ model: "claude-sonnet-4-6", max_tokens: 1000, system: SYSTEM_PROMPT, tools: TOOLS, messages: conversationHistory })
    });
    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      finalText = `API error: ${err.error?.message || response.statusText}`;
      break;
    }
    const data = await response.json();
    if (!data.content) { finalText = "No response. Please try again."; break; }
    const toolUseBlocks = data.content.filter(b => b.type === "tool_use");
    if (toolUseBlocks.length === 0) {
      finalText = data.content.filter(b => b.type === "text").map(b => b.text).join("\n");
      conversationHistory.push({ role: "assistant", content: data.content });
      break;
    }
    conversationHistory.push({ role: "assistant", content: data.content });
    toolCallsToShow = toolCallsToShow.concat(toolUseBlocks.map(b => ({ name: b.name, input: b.input })));
    conversationHistory.push({ role: "user", content: toolUseBlocks.map(b => ({ type: "tool_result", tool_use_id: b.id, content: JSON.stringify(executeTool(b.name, b.input)) })) });
  }
  return { text: finalText, toolCalls: toolCallsToShow };
}
