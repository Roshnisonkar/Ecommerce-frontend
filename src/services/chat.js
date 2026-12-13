import api from './api';

export const sendChatMessage = async (messages) => {
  const { data } = await api.post('/chat', { messages });
  return data.data.reply;
};
