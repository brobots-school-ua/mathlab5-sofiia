import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

type Ex = { question: string; answer: string; hint?: string };

const data: { section: string; title: string; exercises: Ex[] }[] = [
  // ══════════════════════════════════════════════════════
  // НАТУРАЛЬНІ ЧИСЛА
  // ══════════════════════════════════════════════════════
  {
    section: "Натуральні числа",
    title: "Читання і запис чисел",
    exercises: [
      { question: "Запиши цифрами: сімнадцять тисяч двісті тридцять п'ять", answer: "17235" },
      { question: "Запиши цифрами: двісті тисяч сорок", answer: "200040" },
      { question: "Запиши цифрами: п'ять мільйонів триста тисяч", answer: "5300000" },
      { question: "Запиши цифрами: дев'яносто дев'ять тисяч дев'ятсот дев'яносто дев'ять", answer: "99999" },
      { question: "Запиши цифрами: один мільйон один", answer: "1000001" },
      { question: "Скільки цифр у числі 1 000 000?", answer: "7" },
      { question: "Скільки цифр у числі 100 000?", answer: "6" },
      { question: "Яке найменше шестицифрове число?", answer: "100000" },
      { question: "Яке найбільше чотирицифрове число?", answer: "9999" },
      { question: "Яке найменше семицифрове число?", answer: "1000000" },
      { question: "Запиши цифрами: три тисячі нуль сім", answer: "3007" },
      { question: "Запиши цифрами: сімдесят тисяч вісімсот", answer: "70800" },
    ],
  },
  {
    section: "Натуральні числа",
    title: "Порівняння чисел",
    exercises: [
      { question: "Яке число більше: 3456 чи 3546? (запиши більше)", answer: "3546" },
      { question: "Яке число менше: 10001 чи 9999? (запиши менше)", answer: "9999" },
      { question: "Яке число більше: 75000 чи 74999?", answer: "75000" },
      { question: "Між якими числами стоїть 999? (запиши наступне після 999)", answer: "1000" },
      { question: "Яке число більше: 123456 чи 123465?", answer: "123465" },
      { question: "Яке число менше: 1000000 чи 999999?", answer: "999999" },
      { question: "Впиши пропущене: 4 998, 4 999, ?, 5 001", answer: "5000" },
      { question: "Впиши пропущене: 99 998, 99 999, ?, 100 001", answer: "100000" },
      { question: "Яке число більше: 7070 чи 7007?", answer: "7070" },
      { question: "Яке число менше: 50001 чи 49999?", answer: "49999" },
      { question: "Яке число між 1 999 999 і 2 000 001?", answer: "2000000" },
      { question: "Яке число більше: 305000 чи 350000?", answer: "350000" },
    ],
  },
  {
    section: "Натуральні числа",
    title: "Округлення до десятків",
    exercises: [
      { question: "Округли 47 до десятків", answer: "50" },
      { question: "Округли 43 до десятків", answer: "40" },
      { question: "Округли 75 до десятків", answer: "80", hint: "5 — округляємо вгору" },
      { question: "Округли 251 до десятків", answer: "250" },
      { question: "Округли 256 до десятків", answer: "260" },
      { question: "Округли 1234 до десятків", answer: "1230" },
      { question: "Округли 1235 до десятків", answer: "1240" },
      { question: "Округли 999 до десятків", answer: "1000" },
      { question: "Округли 3 672 до десятків", answer: "3670" },
      { question: "Округли 3 675 до десятків", answer: "3680" },
      { question: "Округли 10 098 до десятків", answer: "10100" },
      { question: "Округли 24 995 до десятків", answer: "25000" },
    ],
  },
  {
    section: "Натуральні числа",
    title: "Округлення до сотень і тисяч",
    exercises: [
      { question: "Округли 349 до сотень", answer: "300" },
      { question: "Округли 350 до сотень", answer: "400", hint: "5 — округляємо вгору" },
      { question: "Округли 2 461 до сотень", answer: "2500" },
      { question: "Округли 2 449 до сотень", answer: "2400" },
      { question: "Округли 3 467 до тисяч", answer: "3000" },
      { question: "Округли 3 567 до тисяч", answer: "4000" },
      { question: "Округли 74 500 до тисяч", answer: "75000" },
      { question: "Округли 74 499 до тисяч", answer: "74000" },
      { question: "Округли 6 450 до сотень", answer: "6500" },
      { question: "Округли 199 999 до тисяч", answer: "200000" },
      { question: "Округли 45 678 до тисяч", answer: "46000" },
      { question: "Округли 45 678 до сотень", answer: "45700" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // ДОДАВАННЯ І ВІДНІМАННЯ
  // ══════════════════════════════════════════════════════
  {
    section: "Додавання і віднімання",
    title: "Усне додавання",
    exercises: [
      { question: "48 + 37 = ?", answer: "85" },
      { question: "65 + 28 = ?", answer: "93" },
      { question: "99 + 1 = ?", answer: "100" },
      { question: "347 + 53 = ?", answer: "400" },
      { question: "375 + 425 = ?", answer: "800" },
      { question: "500 + 499 = ?", answer: "999" },
      { question: "1 000 + 999 = ?", answer: "1999" },
      { question: "2 500 + 2 500 = ?", answer: "5000" },
      { question: "750 + 250 = ?", answer: "1000" },
      { question: "4 600 + 5 400 = ?", answer: "10000" },
      { question: "73 + 27 = ?", answer: "100" },
      { question: "456 + 44 = ?", answer: "500" },
    ],
  },
  {
    section: "Додавання і віднімання",
    title: "Усне віднімання",
    exercises: [
      { question: "100 - 37 = ?", answer: "63" },
      { question: "1000 - 1 = ?", answer: "999" },
      { question: "500 - 249 = ?", answer: "251" },
      { question: "1000 - 357 = ?", answer: "643" },
      { question: "5000 - 1 = ?", answer: "4999" },
      { question: "10 000 - 1 = ?", answer: "9999" },
      { question: "800 - 450 = ?", answer: "350" },
      { question: "2000 - 750 = ?", answer: "1250" },
      { question: "600 - 248 = ?", answer: "352" },
      { question: "3000 - 2001 = ?", answer: "999" },
      { question: "7000 - 4286 = ?", answer: "2714" },
      { question: "10 000 - 3 456 = ?", answer: "6544" },
    ],
  },
  {
    section: "Додавання і віднімання",
    title: "Письмове додавання і віднімання",
    exercises: [
      { question: "2 456 + 1 788 = ?", answer: "4244" },
      { question: "3 749 + 2 651 = ?", answer: "6400" },
      { question: "12 345 + 6 789 = ?", answer: "19134" },
      { question: "50 000 - 12 345 = ?", answer: "37655" },
      { question: "7 000 - 4 286 = ?", answer: "2714" },
      { question: "100 000 - 56 789 = ?", answer: "43211" },
      { question: "38 467 + 41 533 = ?", answer: "80000" },
      { question: "99 999 + 1 = ?", answer: "100000" },
      { question: "1 000 000 - 1 = ?", answer: "999999" },
      { question: "25 674 + 34 326 = ?", answer: "60000" },
      { question: "87 654 - 12 345 = ?", answer: "75309" },
      { question: "450 000 + 550 000 = ?", answer: "1000000" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // МНОЖЕННЯ І ДІЛЕННЯ
  // ══════════════════════════════════════════════════════
  {
    section: "Множення і ділення",
    title: "Множення на одноцифрове число",
    exercises: [
      { question: "24 × 5 = ?", answer: "120" },
      { question: "36 × 7 = ?", answer: "252" },
      { question: "125 × 8 = ?", answer: "1000" },
      { question: "48 × 6 = ?", answer: "288" },
      { question: "99 × 9 = ?", answer: "891" },
      { question: "375 × 4 = ?", answer: "1500" },
      { question: "143 × 7 = ?", answer: "1001" },
      { question: "250 × 4 = ?", answer: "1000" },
      { question: "625 × 8 = ?", answer: "5000" },
      { question: "111 × 9 = ?", answer: "999" },
      { question: "175 × 4 = ?", answer: "700" },
      { question: "67 × 3 = ?", answer: "201" },
    ],
  },
  {
    section: "Множення і ділення",
    title: "Ділення на одноцифрове число",
    exercises: [
      { question: "144 ÷ 12 = ?", answer: "12" },
      { question: "480 ÷ 8 = ?", answer: "60" },
      { question: "630 ÷ 9 = ?", answer: "70" },
      { question: "1000 ÷ 8 = ?", answer: "125" },
      { question: "5000 ÷ 4 = ?", answer: "1250" },
      { question: "2016 ÷ 7 = ?", answer: "288" },
      { question: "3600 ÷ 9 = ?", answer: "400" },
      { question: "1260 ÷ 6 = ?", answer: "210" },
      { question: "4500 ÷ 5 = ?", answer: "900" },
      { question: "7200 ÷ 8 = ?", answer: "900" },
      { question: "840 ÷ 7 = ?", answer: "120" },
      { question: "2700 ÷ 9 = ?", answer: "300" },
    ],
  },
  {
    section: "Множення і ділення",
    title: "Порядок дій",
    exercises: [
      { question: "3 × 4 + 2 × 5 = ?", answer: "22" },
      { question: "10 + 4 × 3 = ?", answer: "22" },
      { question: "100 - 5 × 8 = ?", answer: "60" },
      { question: "(10 + 5) × 4 = ?", answer: "60" },
      { question: "48 ÷ 6 + 3 × 5 = ?", answer: "23" },
      { question: "(100 - 40) ÷ 5 = ?", answer: "12" },
      { question: "2 × (30 - 15) + 5 = ?", answer: "35" },
      { question: "120 ÷ (4 × 5) = ?", answer: "6" },
      { question: "50 - 3 × (4 + 2) = ?", answer: "32" },
      { question: "(8 + 4) × (10 - 3) = ?", answer: "84" },
      { question: "100 ÷ 5 + 3 × 4 = ?", answer: "32" },
      { question: "5 × 5 - 4 × 4 = ?", answer: "9" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // ДІЛЬНИКИ І КРАТНІ
  // ══════════════════════════════════════════════════════
  {
    section: "Дільники і кратні",
    title: "Прості і складені числа",
    exercises: [
      { question: "Чи є 17 простим? (так/ні)", answer: "так" },
      { question: "Чи є 51 простим? (так/ні)", answer: "ні", hint: "51 = 3 × 17" },
      { question: "Чи є 37 простим? (так/ні)", answer: "так" },
      { question: "Чи є 91 простим? (так/ні)", answer: "ні", hint: "91 = 7 × 13" },
      { question: "Найменше просте число = ?", answer: "2" },
      { question: "Скільки простих чисел від 1 до 10?", answer: "4", hint: "2, 3, 5, 7" },
      { question: "Чи є 1 простим числом? (так/ні)", answer: "ні", hint: "1 не вважається простим" },
      { question: "Яке найменше парне просте число?", answer: "2" },
      { question: "Чи є 49 простим? (так/ні)", answer: "ні", hint: "49 = 7 × 7" },
      { question: "Чи є 97 простим? (так/ні)", answer: "так" },
      { question: "Скільки дільників у числа 12?", answer: "6", hint: "1, 2, 3, 4, 6, 12" },
      { question: "Скільки дільників у числа 7?", answer: "2", hint: "1 і 7" },
    ],
  },
  {
    section: "Дільники і кратні",
    title: "НСД двох чисел",
    exercises: [
      { question: "НСД(12, 18) = ?", answer: "6" },
      { question: "НСД(24, 36) = ?", answer: "12" },
      { question: "НСД(100, 75) = ?", answer: "25" },
      { question: "НСД(8, 12) = ?", answer: "4" },
      { question: "НСД(15, 25) = ?", answer: "5" },
      { question: "НСД(7, 14) = ?", answer: "7" },
      { question: "НСД(16, 24) = ?", answer: "8" },
      { question: "НСД(9, 27) = ?", answer: "9" },
      { question: "НСД(50, 75) = ?", answer: "25" },
      { question: "НСД(13, 26) = ?", answer: "13" },
      { question: "НСД(48, 64) = ?", answer: "16" },
      { question: "НСД(30, 45) = ?", answer: "15" },
    ],
  },
  {
    section: "Дільники і кратні",
    title: "НСК двох чисел",
    exercises: [
      { question: "НСК(4, 6) = ?", answer: "12" },
      { question: "НСК(3, 5) = ?", answer: "15" },
      { question: "НСК(6, 9) = ?", answer: "18" },
      { question: "НСК(4, 10) = ?", answer: "20" },
      { question: "НСК(8, 12) = ?", answer: "24" },
      { question: "НСК(5, 7) = ?", answer: "35" },
      { question: "НСК(6, 4) = ?", answer: "12" },
      { question: "НСК(3, 9) = ?", answer: "9" },
      { question: "НСК(10, 15) = ?", answer: "30" },
      { question: "НСК(12, 16) = ?", answer: "48" },
      { question: "НСК(7, 14) = ?", answer: "14" },
      { question: "НСК(6, 10) = ?", answer: "30" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // ЗВИЧАЙНІ ДРОБИ
  // ══════════════════════════════════════════════════════
  {
    section: "Звичайні дроби",
    title: "Скорочення дробів",
    exercises: [
      { question: "Скороти: 6/8", answer: "3/4" },
      { question: "Скороти: 10/15", answer: "2/3" },
      { question: "Скороти: 12/16", answer: "3/4" },
      { question: "Скороти: 4/6", answer: "2/3" },
      { question: "Скороти: 9/12", answer: "3/4" },
      { question: "Скороти: 15/20", answer: "3/4" },
      { question: "Скороти: 8/12", answer: "2/3" },
      { question: "Скороти: 6/9", answer: "2/3" },
      { question: "Скороти: 14/21", answer: "2/3" },
      { question: "Скороти: 25/100", answer: "1/4" },
      { question: "Скороти: 18/24", answer: "3/4" },
      { question: "Скороти: 50/100", answer: "1/2" },
    ],
  },
  {
    section: "Звичайні дроби",
    title: "Додавання і віднімання дробів",
    exercises: [
      { question: "1/4 + 1/4 = ?", answer: "2/4", hint: "Можна скоротити до 1/2" },
      { question: "3/7 + 2/7 = ?", answer: "5/7" },
      { question: "5/8 - 3/8 = ?", answer: "2/8", hint: "Можна скоротити до 1/4" },
      { question: "1/2 + 1/4 = ?", answer: "3/4", hint: "1/2 = 2/4" },
      { question: "1/3 + 1/6 = ?", answer: "1/2", hint: "1/3 = 2/6" },
      { question: "3/4 - 1/2 = ?", answer: "1/4", hint: "1/2 = 2/4" },
      { question: "2/3 + 1/6 = ?", answer: "5/6" },
      { question: "5/6 - 1/3 = ?", answer: "1/2", hint: "1/3 = 2/6" },
      { question: "1/2 + 1/3 = ?", answer: "5/6", hint: "Знаменник 6" },
      { question: "3/4 - 1/3 = ?", answer: "5/12", hint: "Знаменник 12" },
      { question: "7/10 - 2/5 = ?", answer: "3/10", hint: "2/5 = 4/10" },
      { question: "1/4 + 3/8 = ?", answer: "5/8", hint: "1/4 = 2/8" },
    ],
  },
  {
    section: "Звичайні дроби",
    title: "Порівняння дробів",
    exercises: [
      { question: "Який дріб більший: 3/4 чи 2/3?", answer: "3/4", hint: "9/12 > 8/12" },
      { question: "Який дріб менший: 1/2 чи 1/3?", answer: "1/3" },
      { question: "Який дріб більший: 2/5 чи 3/7?", answer: "3/7", hint: "14/35 < 15/35" },
      { question: "Який дріб менший: 5/6 чи 7/8?", answer: "5/6", hint: "20/24 < 21/24" },
      { question: "Який дріб більший: 1/4 чи 1/5?", answer: "1/4" },
      { question: "Який дріб більший: 4/5 чи 5/6?", answer: "5/6" },
      { question: "Який дріб менший: 2/3 чи 3/5?", answer: "3/5", hint: "10/15 > 9/15" },
      { question: "Який дріб більший: 3/8 чи 2/5?", answer: "2/5", hint: "15/40 < 16/40" },
      { question: "Який дріб менший: 5/7 чи 3/4?", answer: "5/7", hint: "20/28 < 21/28" },
      { question: "Який дріб більший: 7/10 чи 2/3?", answer: "7/10", hint: "21/30 > 20/30" },
      { question: "Який дріб більший: 1/6 чи 1/7?", answer: "1/6" },
      { question: "Який дріб менший: 4/9 чи 5/12?", answer: "5/12", hint: "16/36 > 15/36" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // ДЕСЯТКОВІ ДРОБИ
  // ══════════════════════════════════════════════════════
  {
    section: "Десяткові дроби",
    title: "Читання і запис десяткових дробів",
    exercises: [
      { question: "Запиши: три цілих п'ять десятих", answer: "3.5" },
      { question: "Запиши: нуль цілих сім десятих", answer: "0.7" },
      { question: "Запиши: дві цілих двадцять п'ять сотих", answer: "2.25" },
      { question: "Запиши 1/4 як десятковий дріб", answer: "0.25" },
      { question: "Запиши 3/5 як десятковий дріб", answer: "0.6" },
      { question: "Запиши 1/2 як десятковий дріб", answer: "0.5" },
      { question: "Запиши 3/4 як десятковий дріб", answer: "0.75" },
      { question: "Запиши 1/5 як десятковий дріб", answer: "0.2" },
      { question: "0.7 = ?/10", answer: "7/10" },
      { question: "0.25 = ?/100", answer: "25/100" },
      { question: "Запиши 1/8 як десятковий дріб", answer: "0.125" },
      { question: "Запиши 7/10 як десятковий дріб", answer: "0.7" },
    ],
  },
  {
    section: "Десяткові дроби",
    title: "Порівняння десяткових дробів",
    exercises: [
      { question: "Яке число більше: 0.9 чи 0.85?", answer: "0.9" },
      { question: "Яке число більше: 1.01 чи 1.1?", answer: "1.1" },
      { question: "Яке число менше: 0.5 чи 0.50?", answer: "0.5", hint: "Вони рівні!" },
      { question: "Яке число більше: 2.09 чи 2.9?", answer: "2.9" },
      { question: "Яке число менше: 5.5 чи 5.50?", answer: "5.5", hint: "Вони рівні!" },
      { question: "Яке число більше: 0.07 чи 0.7?", answer: "0.7" },
      { question: "Яке число менше: 3.14 чи 3.41?", answer: "3.14" },
      { question: "Яке число більше: 10.01 чи 9.99?", answer: "10.01" },
      { question: "Яке число менше: 0.100 чи 0.099?", answer: "0.099" },
      { question: "Яке число більше: 1.005 чи 1.05?", answer: "1.05" },
      { question: "Яке число менше: 7.7 чи 7.70?", answer: "7.7", hint: "Вони рівні!" },
      { question: "Яке число більше: 0.303 чи 0.33?", answer: "0.33" },
    ],
  },
  {
    section: "Десяткові дроби",
    title: "Округлення десяткових дробів",
    exercises: [
      { question: "Округли 3.47 до десятих", answer: "3.5" },
      { question: "Округли 5.34 до цілих", answer: "5" },
      { question: "Округли 12.65 до десятих", answer: "12.7", hint: "5 — округляємо вгору" },
      { question: "Округли 0.05 до десятих", answer: "0.1" },
      { question: "Округли 2.449 до десятих", answer: "2.4" },
      { question: "Округли 7.95 до цілих", answer: "8" },
      { question: "Округли 0.999 до десятих", answer: "1.0" },
      { question: "Округли 14.45 до десятих", answer: "14.5" },
      { question: "Округли 3.749 до сотих", answer: "3.75" },
      { question: "Округли 9.996 до сотих", answer: "10.00" },
      { question: "Округли 0.154 до сотих", answer: "0.15" },
      { question: "Округли 6.555 до сотих", answer: "6.56" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // ДІЇ З ДЕСЯТКОВИМИ ДРОБАМИ
  // ══════════════════════════════════════════════════════
  {
    section: "Дії з десятковими дробами",
    title: "Додавання десяткових дробів",
    exercises: [
      { question: "1.5 + 2.3 = ?", answer: "3.8" },
      { question: "2.5 + 0.75 = ?", answer: "3.25" },
      { question: "0.7 + 0.3 = ?", answer: "1" },
      { question: "3.14 + 2.86 = ?", answer: "6" },
      { question: "5.6 + 4.4 = ?", answer: "10" },
      { question: "0.25 + 0.75 = ?", answer: "1" },
      { question: "1.125 + 0.875 = ?", answer: "2" },
      { question: "7.3 + 2.7 = ?", answer: "10" },
      { question: "4.56 + 5.44 = ?", answer: "10" },
      { question: "0.01 + 0.99 = ?", answer: "1" },
      { question: "3.7 + 1.35 = ?", answer: "5.05" },
      { question: "12.5 + 7.56 = ?", answer: "20.06" },
    ],
  },
  {
    section: "Дії з десятковими дробами",
    title: "Віднімання десяткових дробів",
    exercises: [
      { question: "5.0 - 1.7 = ?", answer: "3.3" },
      { question: "10 - 3.6 = ?", answer: "6.4" },
      { question: "1 - 0.25 = ?", answer: "0.75" },
      { question: "3 - 1.5 = ?", answer: "1.5" },
      { question: "10 - 0.1 = ?", answer: "9.9" },
      { question: "5.5 - 2.25 = ?", answer: "3.25" },
      { question: "100 - 0.01 = ?", answer: "99.99" },
      { question: "4.7 - 2.34 = ?", answer: "2.36" },
      { question: "7 - 3.75 = ?", answer: "3.25" },
      { question: "1 - 0.001 = ?", answer: "0.999" },
      { question: "20 - 14.6 = ?", answer: "5.4" },
      { question: "5.05 - 3.5 = ?", answer: "1.55" },
    ],
  },
  {
    section: "Дії з десятковими дробами",
    title: "Множення і ділення десяткових дробів",
    exercises: [
      { question: "0.4 × 5 = ?", answer: "2" },
      { question: "1.2 × 3 = ?", answer: "3.6" },
      { question: "0.25 × 4 = ?", answer: "1" },
      { question: "3.6 ÷ 4 = ?", answer: "0.9" },
      { question: "4.8 ÷ 6 = ?", answer: "0.8" },
      { question: "7.2 ÷ 8 = ?", answer: "0.9" },
      { question: "1.5 × 6 = ?", answer: "9" },
      { question: "0.5 × 0.5 = ?", answer: "0.25" },
      { question: "2.4 ÷ 0.6 = ?", answer: "4", hint: "24 ÷ 6 = 4" },
      { question: "7.2 ÷ 0.8 = ?", answer: "9", hint: "72 ÷ 8 = 9" },
      { question: "0.3 × 0.3 = ?", answer: "0.09" },
      { question: "12.5 ÷ 0.5 = ?", answer: "25", hint: "125 ÷ 5 = 25" },
    ],
  },

  // ══════════════════════════════════════════════════════
  // ВІДСОТКИ
  // ══════════════════════════════════════════════════════
  {
    section: "Відсотки",
    title: "Знаходження відсотка від числа",
    exercises: [
      { question: "10% від 200 = ?", answer: "20" },
      { question: "50% від 80 = ?", answer: "40" },
      { question: "25% від 120 = ?", answer: "30" },
      { question: "1% від 500 = ?", answer: "5" },
      { question: "20% від 150 = ?", answer: "30" },
      { question: "5% від 60 = ?", answer: "3" },
      { question: "75% від 40 = ?", answer: "30" },
      { question: "30% від 90 = ?", answer: "27" },
      { question: "15% від 200 = ?", answer: "30" },
      { question: "100% від 75 = ?", answer: "75" },
      { question: "10% від 1500 = ?", answer: "150" },
      { question: "25% від 400 = ?", answer: "100" },
    ],
  },
  {
    section: "Відсотки",
    title: "Число за його відсотком",
    exercises: [
      { question: "20 — це 10% від якого числа?", answer: "200", hint: "10% = 20, тому 100% = 20×10" },
      { question: "5 — це 1% від якого числа?", answer: "500", hint: "1% = 5, тому 100% = 5×100" },
      { question: "30 — це 50% від якого числа?", answer: "60", hint: "50% = 30, тому 100% = 30×2" },
      { question: "15 — це 25% від якого числа?", answer: "60", hint: "25% = 15, тому 100% = 15×4" },
      { question: "40 — це 20% від якого числа?", answer: "200" },
      { question: "6 — це 3% від якого числа?", answer: "200", hint: "1% = 2, тому 100% = 200" },
      { question: "25 — це 5% від якого числа?", answer: "500" },
      { question: "12 — це 4% від якого числа?", answer: "300" },
      { question: "90 — це 30% від якого числа?", answer: "300" },
      { question: "75 — це 25% від якого числа?", answer: "300" },
      { question: "48 — це 80% від якого числа?", answer: "60" },
      { question: "9 — це 15% від якого числа?", answer: "60" },
    ],
  },
];

async function main() {
  console.log("Seeding...");

  // Clean up old data
  await prisma.exerciseResult.deleteMany({});
  await prisma.exercise.deleteMany({});
  await prisma.topic.deleteMany({});

  let topicOrder = 1;
  let totalExercises = 0;

  for (const { section, title, exercises } of data) {
    const topic = await prisma.topic.create({
      data: { title, section, order: topicOrder++ },
    });
    await prisma.exercise.createMany({
      data: exercises.map((e, i) => ({
        topicId: topic.id,
        question: e.question,
        answer: e.answer,
        hint: e.hint ?? null,
        order: i + 1,
      })),
    });
    totalExercises += exercises.length;
    console.log(`  ✓ ${section} / ${title} (${exercises.length})`);
  }

  console.log(`\nCreated ${data.length} topics, ${totalExercises} exercises`);

  // Achievements
  const achievements = [
    { code: "first_step", title: "Перший крок", description: "Виконай перше завдання", icon: "🌱" },
    { code: "streak_3", title: "3 дні поспіль", description: "Займайся 3 дні поспіль", icon: "🔥" },
    { code: "streak_5", title: "5 днів поспіль", description: "Займайся 5 днів поспіль", icon: "🔥" },
    { code: "streak_7", title: "Тижневий марафон", description: "Займайся 7 днів поспіль", icon: "🏆" },
    { code: "streak_30", title: "Математичний монстр", description: "30 днів поспіль", icon: "🦁" },
    { code: "exercises_10", title: "Початківець", description: "Виконай 10 задач", icon: "⭐" },
    { code: "exercises_50", title: "Практик", description: "Виконай 50 задач", icon: "💪" },
    { code: "exercises_100", title: "Майстер тренажерів", description: "Виконай 100 задач", icon: "🎓" },
    { code: "topic_done", title: "Знавець теми", description: "Пройди всі задачі теми", icon: "📚" },
    { code: "detective_1", title: "Юний детектив", description: "Розгадай першу справу", icon: "🕵️" },
  ];

  for (const a of achievements) {
    await prisma.achievement.upsert({ where: { code: a.code }, update: a, create: a });
  }
  console.log(`Created ${achievements.length} achievements`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
