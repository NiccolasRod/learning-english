import { BookOpen, Gamepad2, Headphones, Layers, MessageCircle, PenLine, RefreshCw } from 'lucide-react'

export const modules = [
  { icon: Layers, name: 'Flashcards', desc: 'Vocabulário útil para o trabalho e viagens, com revisão de palavras novas.' },
  { icon: Headphones, name: 'Listening', desc: 'Áudios curtos com perguntas e script para conferir o que você ouviu.' },
  { icon: BookOpen, name: 'Reading', desc: 'Textos objetivos seguidos de questões de compreensão.' },
  { icon: MessageCircle, name: 'Conversa com o Leo', desc: 'Pratique diálogos do dia a dia com um parceiro de conversa.' },
  { icon: PenLine, name: 'Writing', desc: 'Prompts de escrita para organizar ideias em inglês.' },
  { icon: Gamepad2, name: 'Quiz', desc: 'Desafios rápidos de vocabulário para fixar o conteúdo.' },
]

// Ciclo de 7 dias, igual ao PLAN de prototype/index.html
export const weeklyPlan = [
  { icon: PenLine, name: 'Writing', desc: 'Escreva sobre seu fim de semana', time: '15 min' },
  { icon: Headphones, name: 'Listening', desc: 'Ouça um áudio curto e responda', time: '15 min' },
  { icon: Layers, name: 'Flashcards', desc: 'Revise vocabulário novo', time: '15 min' },
  { icon: MessageCircle, name: 'Chatbot', desc: 'Pratique conversação com o Leo', time: '20 min' },
  { icon: BookOpen, name: 'Reading', desc: 'Leia um texto e responda', time: '15 min' },
  { icon: Gamepad2, name: 'Game/Quiz', desc: 'Quiz interativo de vocabulário', time: '15 min' },
  { icon: RefreshCw, name: 'Revisão', desc: 'Repita flashcards e frases da semana', time: '20 min' },
]

export const phrases = [
  'Nice to meet you',
  "Let's schedule a meeting",
  'Where is the boarding gate?',
  'Could you repeat that?',
  "I'd like to check in",
  'Let me share my screen',
  'How much is it?',
  'Looking forward to it',
]

// Fotos da videochamada do topo (Pexels, licença livre): pexels.com/photo/6325926 e pexels.com/photo/3762804
export const heroImages = {
  teacher: '/images/professor.jpg',
  student: '/images/aluno.jpg',
}
