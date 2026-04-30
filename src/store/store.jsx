import { create } from "zustand";

const persons = [
  {
    id: 1,
    name: "Иван Иванов",
    email: "ivan1@example.com",
    age: 25,
    isActive: true,
  },
  {
    id: 2,
    name: "Мария Петрова",
    email: "maria2@example.com",
    age: 30,
    isActive: false,
  },
  {
    id: 3,
    name: "Алексей Смирнов",
    email: "alex3@example.com",
    age: 22,
    isActive: true,
  },
  {
    id: 4,
    name: "Ольга Кузнецова",
    email: "olga4@example.com",
    age: 27,
    isActive: true,
  },
  {
    id: 5,
    name: "Дмитрий Соколов",
    email: "dmitry5@example.com",
    age: 35,
    isActive: false,
  },
  {
    id: 6,
    name: "Анна Попова",
    email: "anna6@example.com",
    age: 29,
    isActive: true,
  },
  {
    id: 7,
    name: "Сергей Лебедев",
    email: "sergey7@example.com",
    age: 31,
    isActive: false,
  },
  {
    id: 8,
    name: "Елена Новикова",
    email: "elena8@example.com",
    age: 24,
    isActive: true,
  },
  {
    id: 9,
    name: "Андрей Морозов",
    email: "andrey9@example.com",
    age: 28,
    isActive: true,
  },
  {
    id: 10,
    name: "Татьяна Волкова",
    email: "tatiana10@example.com",
    age: 33,
    isActive: false,
  },
  {
    id: 11,
    name: "Николай Фёдоров",
    email: "nikolay11@example.com",
    age: 40,
    isActive: true,
  },
  {
    id: 12,
    name: "Ирина Михайлова",
    email: "irina12@example.com",
    age: 26,
    isActive: true,
  },
  {
    id: 13,
    name: "Владимир Орлов",
    email: "vladimir13@example.com",
    age: 37,
    isActive: false,
  },
  {
    id: 14,
    name: "Юлия Козлова",
    email: "yulia14@example.com",
    age: 23,
    isActive: true,
  },
  {
    id: 15,
    name: "Павел Захаров",
    email: "pavel15@example.com",
    age: 32,
    isActive: true,
  },
  {
    id: 16,
    name: "Ксения Павлова",
    email: "ksenia16@example.com",
    age: 27,
    isActive: false,
  },
  {
    id: 17,
    name: "Роман Семёнов",
    email: "roman17@example.com",
    age: 29,
    isActive: true,
  },
  {
    id: 18,
    name: "Дарья Голубева",
    email: "daria18@example.com",
    age: 21,
    isActive: true,
  },
  {
    id: 19,
    name: "Евгений Воробьёв",
    email: "evgeny19@example.com",
    age: 36,
    isActive: false,
  },
  {
    id: 20,
    name: "Светлана Белова",
    email: "svetlana20@example.com",
    age: 28,
    isActive: true,
  },
];

export const useStore = create((set) => ({
  count: 0,
  activePerson: [...persons],

  // counter
  countPlus: () =>
    set((state) => ({
      count: state.count + 1,
    })),

  countMinus: () =>
    set((state) => ({
      count: state.count > 0 ? state.count - 1 : 0,
    })),

  resetCount: () =>
    set((state) => ({
      count: (state.count = 0),
    })),

  // person
  filterActivePerson: () =>
    set((state) => ({
      activePerson: state.activePerson.filter((p) => p.isActive),
    })),

  // sorted
  sortPerson: (operation) =>
    set((state) => {
      let sorted = [...state.activePerson];

      // switch (operation) {
      //   case "min":
      //     sorted.sort((a, b) => b.age - a.age);
      //     break;
      //   case "max":
      //     sorted.sort((a, b) => a.age - b.age);
      //     break;
      //   default:
      //     return state;
      // }

      if (operation === "min") {
        sorted.sort((a, b) => b.age - a.age);
      } else if(operation === "max") {
        sorted.sort((a, b) => a.age - b.age);
      }

      return { activePerson: sorted };
    }),

  filterResetPerson: () =>
    set(() => ({
      activePerson: persons,
    })),

  deletePerson: (id) =>
    set((state) => ({
      activePerson: state.activePerson.filter((p) => p.id !== id),
    })),

  clearList: () =>
    set((state) => ({
      activePerson: (state.activePerson = []),
    })),
}));
