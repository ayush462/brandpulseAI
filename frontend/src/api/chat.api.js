import api from "@/lib/axios";


// Create conversation

export const createConversation = async (payload) => {

  const { data } = await api.post(
    "/chat/conversations",
    payload
  );

  return data.conversation;

};


// Get brand conversations

export const getConversations = async (brandId) => {

  const { data } = await api.get(
    `/chat/conversations/brand/${brandId}`
  );

  return data.conversations ?? [];

};


// Get conversation messages

export const getMessages = async (conversationId) => {

  const { data } = await api.get(
    `/chat/conversations/${conversationId}/messages`
  );

  return data.messages ?? [];

};


// Send message

export const sendMessage = async (
  conversationId,
  message
) => {

  const { data } = await api.post(

    `/chat/conversations/${conversationId}/messages`,

    {
      message,
    },

    {
      timeout: 180000,
    }

  );

  return data;

};