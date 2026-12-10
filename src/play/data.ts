import { shuffle } from './match'

export type ChoiceQ = { prompt: string; context?: string; options: string[]; answer: number; explain?: string }

// Teste de nível: em ordem de dificuldade, 2 questões por faixa
export const placement: ChoiceQ[] = [
  { prompt: 'She ___ a doctor.', options: ['are', 'is', 'am', 'be'], answer: 1 },
  { prompt: 'I ___ to the beach last weekend.', options: ['go', 'gone', 'went', 'going'], answer: 2 },
  { prompt: "There isn't ___ milk in the fridge.", options: ['some', 'many', 'a', 'any'], answer: 3 },
  { prompt: 'If it rains tomorrow, we ___ at home.', options: ['will stay', 'would stay', 'stayed', 'stay'], answer: 0 },
  { prompt: "I've lived in this city ___ 2019.", options: ['for', 'since', 'during', 'from'], answer: 1 },
  {
    prompt: 'The report ___ by the time the meeting started.',
    options: ['has finished', 'was finishing', 'had been finished', 'finishes'],
    answer: 2,
  },
  { prompt: "I'd rather you ___ smoke in here.", options: ["don't", "didn't", "won't", 'not'], answer: 1 },
  {
    prompt: 'Hardly ___ the office when it started to pour.',
    options: ['I had left', 'did I leave', 'I left', 'had I left'],
    answer: 3,
  },
]

export const levelFor = (correct: number) => ['A1', 'A1', 'A2', 'A2', 'B1', 'B1', 'B2', 'B2', 'C1'][correct]

export const vocab: [en: string, pt: string][] = [
  ['look forward to', 'aguardar ansiosamente'],
  ['worth it', 'vale a pena'],
  ['crowded', 'lotado'],
  ['staff', 'equipe'],
  ['get around', 'se locomover'],
  ['give up', 'desistir'],
  ['turn down', 'recusar'],
  ['deadline', 'prazo'],
  ['schedule', 'agenda'],
  ['meeting', 'reunião'],
  ['skills', 'habilidades'],
  ['raise', 'aumento de salário'],
  ['hire', 'contratar'],
  ['fire', 'demitir'],
  ['boarding pass', 'cartão de embarque'],
  ['luggage', 'bagagem'],
  ['delayed', 'atrasado'],
  ['layover', 'escala'],
  ['receipt', 'recibo'],
  ['bill', 'conta'],
  ['downtown', 'centro da cidade'],
  ['currency', 'moeda'],
  ['on purpose', 'de propósito'],
  ['figure out', 'descobrir'],
  ['reach out', 'entrar em contato'],
  ['workload', 'carga de trabalho'],
  ['job interview', 'entrevista de emprego'],
  ['customs', 'alfândega'],
  ['sightseeing', 'passeio turístico'],
  ['follow up', 'dar retorno'],
]

// Corrida de 60s: cada palavra vira uma questão com 4 traduções
export const vocabQuestions = (): ChoiceQ[] =>
  shuffle(vocab).map(([en, pt]) => {
    const options = shuffle([pt, ...shuffle(vocab.filter((v) => v[1] !== pt)).slice(0, 3).map((v) => v[1])])
    return { prompt: en, options, answer: options.indexOf(pt) }
  })

const ff = (word: string, right: string, trap: string, other: string, explain: string): ChoiceQ => {
  const options = shuffle([right, trap, other])
  return { prompt: `O que significa "${word}"?`, options, answer: options.indexOf(right), explain }
}

export const falseFriends = (): ChoiceQ[] =>
  shuffle([
    ff('actually', 'na verdade', 'atualmente', 'exatamente', 'Atualmente = currently.'),
    ff('pretend', 'fingir', 'pretender', 'apresentar', 'Pretender = to intend.'),
    ff('push', 'empurrar', 'puxar', 'apertar a mão', 'Puxar = pull.'),
    ff('parents', 'pais', 'parentes', 'padrinhos', 'Parentes = relatives.'),
    ff('college', 'faculdade', 'colégio', 'colega', 'Colégio = school.'),
    ff('library', 'biblioteca', 'livraria', 'livreiro', 'Livraria = bookstore.'),
    ff('exquisite', 'requintado', 'esquisito', 'exigente', 'Esquisito = weird.'),
    ff('lunch', 'almoço', 'lanche', 'jantar', 'Lanche = snack.'),
    ff('costume', 'fantasia', 'costume', 'roupa de festa', 'Costume = habit.'),
    ff('prejudice', 'preconceito', 'prejuízo', 'julgamento', 'Prejuízo = loss / damage.'),
    ff('realize', 'perceber', 'realizar', 'reavaliar', 'Realizar = to carry out / achieve.'),
    ff('novel', 'romance (livro)', 'novela', 'novidade', 'Novela = soap opera.'),
    ff('sensible', 'sensato', 'sensível', 'sentimental', 'Sensível = sensitive.'),
    ff('eventually', 'no fim das contas', 'eventualmente', 'imediatamente', 'Eventualmente = occasionally.'),
  ])

const sc = (context: string, prompt: string, right: string, ...wrong: string[]): ChoiceQ => {
  const options = shuffle([right, ...wrong])
  return { context, prompt, options, answer: options.indexOf(right) }
}

export const scenarios = (): ChoiceQ[] =>
  shuffle([
    sc('🛂 Imigração', '"What\'s the purpose of your visit?"', "I'm here on vacation for two weeks.", "I'm purpose tourist.", 'Yes, I visit.'),
    sc('🏨 Check-in no hotel', '"Do you have a reservation?"', 'Yes, under the name Silva.', 'Yes, I reserved me.', 'I have a booking of Silva name.'),
    sc('🍽️ Restaurante', 'Você quer pedir a conta.', 'Could we have the check, please?', 'Give me the account.', 'I want to pay the count.'),
    sc('💼 Reunião', 'Você não ouviu o que o colega disse.', 'Sorry, could you repeat that?', 'What? Again.', 'Repeat, please, you speak bad.'),
    sc('🎤 Entrevista de emprego', '"Tell me about yourself."', "I'm a sales manager with five years of experience in tech.", 'I have 30 years and I like pizza.', 'Myself is a person very hard worker.'),
    sc('📧 E-mail', 'Você precisa de mais prazo.', 'Would it be possible to extend the deadline to Friday?', 'I want more time, give me Friday.', 'The deadline is bad for me, change.'),
    sc('🗺️ Na rua', 'Você está perdido.', 'Excuse me, how do I get to the train station?', 'Where is train? Tell me.', 'Excuse, I lost the station.'),
    sc('☕ Cafeteria', '"For here or to go?"', 'To go, please.', 'For go, thanks.', 'I go here.'),
    sc('📞 Videochamada', 'A conexão está ruim e o colega pergunta: "Can you hear me?"', "You're breaking up a little.", 'You are broken.', 'Your voice is cutting in pieces.'),
    sc('👋 Segunda-feira', '"How was your weekend?"', 'Pretty relaxing, thanks! How about yours?', 'It was weekend.', 'I was relaxed in it, and you?'),
  ])

export const sentences = [
  'I look forward to meeting you',
  'Could you send me the report today?',
  'Where is the nearest train station?',
  'I would like a window seat, please',
  'We need to make a decision soon',
  'How long does the flight take?',
  'She has worked here since 2020',
  'Let me check my schedule first',
  'Is breakfast included in the price?',
  "I'm not sure I understand",
  'Can we reschedule the meeting to Friday?',
  'The hotel staff was very friendly',
]

export const dictation = [
  'Nice to meet you.',
  'Where is the gate?',
  'I need a receipt, please.',
  'The flight is delayed.',
  "Let's schedule a meeting.",
  'Can I pay by card?',
  "I'm running a little late.",
  'What time is check-out?',
  'Thanks for your feedback.',
  'See you next week.',
]

export const pronunciation = [
  "I'd like a coffee, please.",
  'Could you help me?',
  'I work in marketing.',
  'How much does it cost?',
  'The weather is beautiful today.',
  "I'm looking forward to it.",
  'Thank you for your time.',
  'Where is the bathroom?',
  "Let's keep in touch.",
  'It was a pleasure.',
]
