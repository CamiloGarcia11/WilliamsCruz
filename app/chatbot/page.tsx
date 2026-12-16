import type { Metadata } from 'next';
import ChatPage from '../chat/page';

export const metadata: Metadata = {
  title: 'Chatbot de Asesoría | Susfinanzas SAS',
  description:
    'Chatea directamente con nuestro asistente virtual sobre reducción de crédito hipotecario, Ley 546 de 1999 y cambio de UVR a Pesos con Susfinanzas SAS.',
};

export default function ChatbotPage() {
  return <ChatPage />;
}
