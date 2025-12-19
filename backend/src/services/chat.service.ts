import prisma from "../db/prisma";

const MAX_HISTORY = 10; // cost control

export async function getOrCreateConversation(sessionId?: string) {
  if (sessionId) {
    const existing = await prisma.conversation.findUnique({
      where: { id: sessionId }
    });
    if (existing) return existing;
  }

  return prisma.conversation.create({
    data: {}
  });
}

export async function saveMessage(
  conversationId: string,
  sender: "user" | "ai",
  text: string
) {
  return prisma.message.create({
    data: {
      conversationId,
      sender,
      text
    }
  });
}

export async function getConversationHistory(conversationId: string) {
  const messages = await prisma.message.findMany({
    where: { conversationId },
    orderBy: { createdAt: "asc" }
  });

  // limit to last N messages for cost control
  return messages.slice(-MAX_HISTORY);
}
