export const GAMES = ['Бүгд', 'MLBB', 'PUBG Mobile', 'Valorant', 'Roblox', 'Genshin Impact'];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Шинэ нь эхэндээ' },
  { value: 'price_asc', label: 'Үнэ: Бага → Их' },
  { value: 'price_desc', label: 'Үнэ: Их → Бага' },
];

export const ORDER_STATUS_META = {
  awaiting_payment: {
    step: 1,
    label: 'Төлбөр хүлээж байна',
    description: 'Зөвшөөрөгдсөн төлбөрийн системээр гүйлгээ баталгаажаагүй байна.',
  },
  payment_confirmed: {
    step: 2,
    label: 'Төлбөр баталгаажсан (Demo)',
    description: 'Бодит системд зөвхөн банк/QPay webhook баталгаажуулна.',
  },
  credentials_delivered: {
    step: 3,
    label: 'Мэдээлэл илгээсэн',
    description: 'Худалдагч бүртгэлийн мэдээллийг шилжүүлсэн.',
  },
  inspection_period: {
    step: 4,
    label: 'Шалгах хугацаа',
    description: 'Худалдан авагч бүх холболтыг шалгаж байна.',
  },
  completed: {
    step: 5,
    label: 'Дууссан',
    description: 'Хоёр тал баталгаажуулсан эсвэл маргаан шийдэгдсэн.',
  },
  disputed: {
    step: 4,
    label: 'Маргаан нээгдсэн',
    description: 'Админ/модератор хянаж шийдвэрлэнэ.',
  },
};

export const LEGAL_NOTICE =
  'Анхаар: Зарим тоглоомын хөгжүүлэгчдийн (Riot Games, Moonton, Krafton, Roblox г.м.) үйлчилгээний нөхцөлд аккаунт шилжүүлэхийг хориглосон байж болзошгүй. Escrowz нь тоглоом хөгжүүлэгчийн албан ёсны төлөөлөгч биш бөгөөд хориглосон зарыг устгах эрхтэй.';