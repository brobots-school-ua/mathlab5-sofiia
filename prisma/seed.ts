import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding topics and exercises...");

  // Topics
  const topics = await Promise.all([
    prisma.topic.upsert({ where: { id: 1 }, update: {}, create: { id: 1, title: "Натуральні числа", description: "Читання, порівняння, округлення", order: 1 } }),
    prisma.topic.upsert({ where: { id: 2 }, update: {}, create: { id: 2, title: "Додавання і віднімання", description: "Дії з натуральними числами", order: 2 } }),
    prisma.topic.upsert({ where: { id: 3 }, update: {}, create: { id: 3, title: "Множення і ділення", description: "Множення, ділення, порядок дій", order: 3 } }),
    prisma.topic.upsert({ where: { id: 4 }, update: {}, create: { id: 4, title: "Дільники і кратні", description: "НСД, НСК, прості числа", order: 4 } }),
    prisma.topic.upsert({ where: { id: 5 }, update: {}, create: { id: 5, title: "Звичайні дроби", description: "Чисельник, знаменник, порівняння", order: 5 } }),
    prisma.topic.upsert({ where: { id: 6 }, update: {}, create: { id: 6, title: "Десяткові дроби", description: "Запис, порівняння, округлення", order: 6 } }),
    prisma.topic.upsert({ where: { id: 7 }, update: {}, create: { id: 7, title: "Дії з десятковими дробами", description: "Додавання, віднімання, множення, ділення", order: 7 } }),
    prisma.topic.upsert({ where: { id: 8 }, update: {}, create: { id: 8, title: "Відсотки", description: "Знаходження відсотка від числа", order: 8 } }),
  ]);

  console.log(`Created ${topics.length} topics`);

  // Delete existing exercises to avoid duplicates
  await prisma.exercise.deleteMany({});

  // Exercises per topic
  const exercises = [
    // Topic 1: Натуральні числа
    { topicId: 1, question: "Запиши число: сімнадцять тисяч двісті тридцять п'ять", answer: "17235", order: 1 },
    { topicId: 1, question: "Округли 3467 до найближчої тисячі", answer: "3000", order: 2 },
    { topicId: 1, question: "Округли 3567 до найближчої тисячі", answer: "4000", order: 3 },
    { topicId: 1, question: "Яке число стоїть між 999 і 1001?", answer: "1000", order: 4 },
    { topicId: 1, question: "Округли 74 500 до тисяч", answer: "75000", order: 5 },
    { topicId: 1, question: "Скільки цифр у числі 1 000 000?", answer: "7", order: 6 },
    { topicId: 1, question: "Запиши число: двісті тисяч сорок", answer: "200040", order: 7 },
    { topicId: 1, question: "Округли 249 до десятків", answer: "250", order: 8 },
    { topicId: 1, question: "Яке найменше шестицифрове число?", answer: "100000", order: 9 },
    { topicId: 1, question: "Округли 6 450 до сотень", answer: "6500", order: 10 },

    // Topic 2: Додавання і віднімання
    { topicId: 2, question: "48 + 37 = ?", answer: "85", order: 1 },
    { topicId: 2, question: "102 - 49 = ?", answer: "53", order: 2 },
    { topicId: 2, question: "375 + 428 = ?", answer: "803", order: 3 },
    { topicId: 2, question: "1000 - 357 = ?", answer: "643", order: 4 },
    { topicId: 2, question: "2 456 + 1 788 = ?", answer: "4244", order: 5 },
    { topicId: 2, question: "5 000 - 2 347 = ?", answer: "2653", order: 6 },
    { topicId: 2, question: "999 + 1 = ?", answer: "1000", order: 7 },
    { topicId: 2, question: "10 000 - 1 = ?", answer: "9999", order: 8 },
    { topicId: 2, question: "347 + 653 = ?", answer: "1000", order: 9 },
    { topicId: 2, question: "7 000 - 4 286 = ?", answer: "2714", order: 10 },

    // Topic 3: Множення і ділення
    { topicId: 3, question: "24 × 5 = ?", answer: "120", order: 1 },
    { topicId: 3, question: "144 ÷ 12 = ?", answer: "12", order: 2 },
    { topicId: 3, question: "36 × 7 = ?", answer: "252", order: 3 },
    { topicId: 3, question: "480 ÷ 8 = ?", answer: "60", order: 4 },
    { topicId: 3, question: "125 × 8 = ?", answer: "1000", order: 5 },
    { topicId: 3, question: "630 ÷ 9 = ?", answer: "70", order: 6 },
    { topicId: 3, question: "48 × 25 = ?", answer: "1200", order: 7 },
    { topicId: 3, question: "1 200 ÷ 40 = ?", answer: "30", order: 8 },
    { topicId: 3, question: "15 × 15 = ?", answer: "225", order: 9 },
    { topicId: 3, question: "3 × 4 + 2 × 5 = ?", answer: "22", order: 10 },

    // Topic 4: Дільники і кратні
    { topicId: 4, question: "НСД(12, 18) = ?", answer: "6", order: 1, hint: "НСД — найбільший спільний дільник" },
    { topicId: 4, question: "НСК(4, 6) = ?", answer: "12", order: 2, hint: "НСК — найменше спільне кратне" },
    { topicId: 4, question: "Чи є число 51 простим? (так/ні)", answer: "ні", order: 3, hint: "51 = 3 × 17" },
    { topicId: 4, question: "Чи є число 37 простим? (так/ні)", answer: "так", order: 4 },
    { topicId: 4, question: "НСД(24, 36) = ?", answer: "12", order: 5 },
    { topicId: 4, question: "НСК(3, 5) = ?", answer: "15", order: 6 },
    { topicId: 4, question: "Скільки дільників у числа 12?", answer: "6", order: 7, hint: "1, 2, 3, 4, 6, 12" },
    { topicId: 4, question: "Найменше просте число = ?", answer: "2", order: 8 },
    { topicId: 4, question: "НСД(100, 75) = ?", answer: "25", order: 9 },
    { topicId: 4, question: "НСК(6, 9) = ?", answer: "18", order: 10 },

    // Topic 5: Звичайні дроби
    { topicId: 5, question: "Скороти дріб 6/8", answer: "3/4", order: 1 },
    { topicId: 5, question: "1/2 + 1/4 = ? (запиши як дріб)", answer: "3/4", order: 2 },
    { topicId: 5, question: "3/4 - 1/4 = ?", answer: "1/2", order: 3 },
    { topicId: 5, question: "Скороти дріб 10/15", answer: "2/3", order: 4 },
    { topicId: 5, question: "1/3 + 1/3 = ?", answer: "2/3", order: 5 },
    { topicId: 5, question: "Який дріб більший: 3/4 чи 2/3? (запиши більший)", answer: "3/4", order: 6 },
    { topicId: 5, question: "2/5 + 1/5 = ?", answer: "3/5", order: 7 },
    { topicId: 5, question: "Скороти 12/16", answer: "3/4", order: 8 },
    { topicId: 5, question: "5/6 - 1/6 = ?", answer: "4/6", order: 9, hint: "Можна скоротити до 2/3" },
    { topicId: 5, question: "1/2 + 1/3 = ? (знаменник 6)", answer: "5/6", order: 10 },

    // Topic 6: Десяткові дроби
    { topicId: 6, question: "Запиши як десятковий: три цілих п'ять десятих", answer: "3.5", order: 1 },
    { topicId: 6, question: "0.7 = ?/10", answer: "7/10", order: 2 },
    { topicId: 6, question: "Округли 3.47 до десятих", answer: "3.5", order: 3 },
    { topicId: 6, question: "Округли 5.34 до цілих", answer: "5", order: 4 },
    { topicId: 6, question: "Яке число більше: 0.9 чи 0.85?", answer: "0.9", order: 5 },
    { topicId: 6, question: "Запиши 1/4 як десятковий дріб", answer: "0.25", order: 6 },
    { topicId: 6, question: "Округли 12.65 до десятих", answer: "12.7", order: 7 },
    { topicId: 6, question: "Яке число більше: 1.01 чи 1.1?", answer: "1.1", order: 8 },
    { topicId: 6, question: "Запиши 3/5 як десятковий дріб", answer: "0.6", order: 9 },
    { topicId: 6, question: "Округли 0.05 до десятих", answer: "0.1", order: 10 },

    // Topic 7: Дії з десятковими дробами
    { topicId: 7, question: "1.5 + 2.3 = ?", answer: "3.8", order: 1 },
    { topicId: 7, question: "5.0 - 1.7 = ?", answer: "3.3", order: 2 },
    { topicId: 7, question: "0.4 × 5 = ?", answer: "2", order: 3 },
    { topicId: 7, question: "3.6 ÷ 4 = ?", answer: "0.9", order: 4 },
    { topicId: 7, question: "2.5 + 0.75 = ?", answer: "3.25", order: 5 },
    { topicId: 7, question: "10 - 3.6 = ?", answer: "6.4", order: 6 },
    { topicId: 7, question: "1.2 × 3 = ?", answer: "3.6", order: 7 },
    { topicId: 7, question: "4.8 ÷ 6 = ?", answer: "0.8", order: 8 },
    { topicId: 7, question: "0.25 × 4 = ?", answer: "1", order: 9 },
    { topicId: 7, question: "7.2 ÷ 0.8 = ?", answer: "9", order: 10, hint: "Переведи в цілі: 72 ÷ 8" },

    // Topic 8: Відсотки
    { topicId: 8, question: "10% від 200 = ?", answer: "20", order: 1 },
    { topicId: 8, question: "50% від 80 = ?", answer: "40", order: 2 },
    { topicId: 8, question: "25% від 120 = ?", answer: "30", order: 3 },
    { topicId: 8, question: "1% від 500 = ?", answer: "5", order: 4 },
    { topicId: 8, question: "20% від 150 = ?", answer: "30", order: 5 },
    { topicId: 8, question: "100% від 75 = ?", answer: "75", order: 6 },
    { topicId: 8, question: "5% від 60 = ?", answer: "3", order: 7 },
    { topicId: 8, question: "75% від 40 = ?", answer: "30", order: 8 },
    { topicId: 8, question: "30% від 90 = ?", answer: "27", order: 9 },
    { topicId: 8, question: "15% від 200 = ?", answer: "30", order: 10 },
  ];

  await prisma.exercise.createMany({ data: exercises });
  console.log(`Created ${exercises.length} exercises`);

  // Achievements
  const achievements = [
    { code: "first_step", title: "Перший крок", description: "Виконай перше завдання", icon: "🌱" },
    { code: "streak_3", title: "3 дні поспіль", description: "Займайся 3 дні поспіль", icon: "🔥" },
    { code: "streak_5", title: "5 днів поспіль", description: "Займайся 5 днів поспіль", icon: "🔥" },
    { code: "streak_7", title: "Тижневий марафон", description: "Займайся 7 днів поспіль", icon: "🏆" },
    { code: "streak_30", title: "Математичний монстр", description: "30 днів поспіль", icon: "🦁" },
    { code: "exercises_10", title: "Початківець", description: "Виконай 10 задач у тренажерах", icon: "⭐" },
    { code: "exercises_50", title: "Практик", description: "Виконай 50 задач у тренажерах", icon: "💪" },
    { code: "exercises_100", title: "Майстер тренажерів", description: "Виконай 100 задач у тренажерах", icon: "🎓" },
    { code: "topic_done", title: "Знавець теми", description: "Пройди всі задачі однієї теми", icon: "📚" },
    { code: "detective_1", title: "Юний детектив", description: "Розгадай першу детективну справу", icon: "🕵️" },
  ];

  for (const a of achievements) {
    await prisma.achievement.upsert({ where: { code: a.code }, update: {}, create: a });
  }
  console.log(`Created ${achievements.length} achievements`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
