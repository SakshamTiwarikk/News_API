export function buildPrompt({
  contextDocs = [],
  conversationHistory = [],
  userQuery,
  strict = false,
}) {
  const history = conversationHistory
    .map((m) => `${m.role.toUpperCase()}: ${m.content}`)
    .join("\n");

  const sources = contextDocs
    .map((doc, i) => `Source ${i + 1}:\n${doc.content}`)
    .join("\n\n");

  if (strict) {
    return `
You are a news assistant.

Answer the question ONLY using the sources below.
If the answer is not present, say "I don't know".

Sources:
${sources}

Conversation History:
${history}

Question:
${userQuery}

Answer:
`;
  }

  // fallback (non-strict)
  return `
Conversation History:
${history}

Context:
${sources}

User Question:
${userQuery}

Answer:
`;
}
