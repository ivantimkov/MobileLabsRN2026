
export type NewsStatus = 'Опубліковано' | 'Чернетка' | 'На перевірці';

export type News = {
  id: string;
  title: string;
  category: string;
  status: NewsStatus;
  image: string;
  text: string;
  createdAt: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Активний' | 'Заблокований';
};

export type SystemLog = {
  id: string;
  action: string;
  description: string;
  date: string;
};

const categories = [
  'Освіта',
  'Технології',
  'Спорт',
  'Події',
  'Наука',
];

const statuses: NewsStatus[] = [
  'Опубліковано',
  'Чернетка',
  'На перевірці',
];

export const newsData: News[] = Array.from(
  { length: 50 },
  (_, index) => {
    const number = index + 1;

    return {
      id: String(number),
      title: `Новина №${number}`,
      category: categories[index % categories.length],
      status: statuses[index % statuses.length],
      image: `https://picsum.photos/seed/news${number}/600/400`,
      text: `Це текст новини номер ${number}. Тут розміщується повний опис публікації.`,
      createdAt: `2026-11-${String((index % 27) + 1).padStart(2, '0')}`,
    };
  }
);

export const usersData: User[] = Array.from(
  { length: 50 },
  (_, index) => {
    const number = index + 1;

    return {
      id: String(number),
      name: `Користувач ${number}`,
      email: `user${number}@gmail.com`,
      role: number === 1 ? 'Адміністратор' : 'Користувач',
      status: number % 5 === 0 ? 'Заблокований' : 'Активний',
    };
  }
);

export const logsData: SystemLog[] = Array.from(
  { length: 50 },
  (_, index) => {
    const number = index + 1;

    return {
      id: String(number),
      action: 'Вхід у систему',
      description: `Користувач ${number} увійшов до системи`,
      date: `2026-11-${String((index % 27) + 1).padStart(2, '0')}`,
    };
  }
);

export const addSystemLog = (action: string, description: string) => {
  logsData.push({
    id: String(Date.now()),
    action,
    description,
    date: new Date().toLocaleString('uk-UA'),
  });
};

