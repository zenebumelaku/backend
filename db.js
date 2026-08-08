const callOptions = [
  { id: 1, name: "AAPL Call", strike: 150, expiry: "2025-12-19", premium: 5.2 },
  { id: 2, name: "TSLA Call", strike: 250, expiry: "2025-11-21", premium: 8.7 },
  { id: 3, name: "AMZN Call", strike: 180, expiry: "2025-10-17", premium: 6.1 },
];

const messages = [{ text: "hello love", user: "abebe", added: new Date() }];

async function getCallById(id) {
  return callOptions.find((c) => c.id === id);
}

function getAllCalls() {
  return callOptions;
}

function getMessages() {
  return messages;
}

function addMessage(text, user) {
  messages.push({ text, user, added: new Date() });
}

module.exports = { getCallById, getAllCalls, getMessages, addMessage };
