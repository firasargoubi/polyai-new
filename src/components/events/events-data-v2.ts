
interface Event {
  id: number;
  date: Date;
  title: string;
  place: string;
  description: string;
  description2: string;
  image: string;
} 

const eventsData = [
  {
    id: 0,
    date: new Date("2020-09-10"),
    title: "Compétition informatique CodeML",
    place: "Auditorium",
    description:
      "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia.",
    description2:
      "Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia.",
    image: "/CodeML.jpeg",
  },
  {
    id: 1,
    date: new Date("2020-09-15"),
    title: "Conférence IVADO",
    place: "Auditorium",
    description:
      "Conférence sur l'intelligence artificielle, Conférence sur l'intelligence artificielle, Conférence sur l'intelligence artificielle, Conférence sur l'intelligence artificielle",
    description2:
      "Conférence sur l'intelligence artificielle, Conférence sur l'intelligence artificielle, Conférence sur l'intelligence artificielle, Conférence sur l'intelligence artificielle",
    image: "",
  },
  {
    id: 2,
    date: new Date("2020-10-15"),
    title: "Introduction à l'intelligence artificielle",
    place: "Auditorium",
    description:
      "Présentation sur l'intelligence artificielle, Présentation sur l'intelligence artificielle, Présentation sur l'intelligence artificielle, Présentation sur l'intelligence artificielle",
    description2:
      "Présentation sur l'intelligence artificielle, Présentation sur l'intelligence artificielle, Présentation sur l'intelligence artificielle, Présentation sur l'intelligence artificielle",
    image: "",
  },
  {
    id: 3,
    date: new Date("2020-10-12"),
    title: "Recherche en IA à Polytechnique Montréal",
    place: "Auditorium",
    description:
      "Présentation sur le travail des chercheurs à Poly, Présentation sur le travail des chercheurs à Poly, Présentation sur le travail des chercheurs à Poly, Présentation sur le travail des chercheurs à Poly",
    description2:
      "Présentation sur le travail des chercheurs à Poly, Présentation sur le travail des chercheurs à Poly, Présentation sur le travail des chercheurs à Poly, Présentation sur le travail des chercheurs à Poly",
    image: "",
  },
  {
    id: 4,
    date: new Date("2020-10-30"),
    title: "Workshop #1",
    place: "Auditorium",
    description:
      "Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla",
    description2:
      "Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla",
    image: "",
  },
  {
    id: 5,
    date: new Date("2020-10-27"),
    title: "Workshop #1",
    place: "Auditorium",
    description:
      "Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla",
    description2:
      "Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla",
    image: "",
  },
  {
    id: 6,
    date: new Date("2020-12-09"),
    title: "Workshop #1",
    place: "Auditorium",
    description:
      "Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla",
    description2:
      "Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla",
    image: "",
  },
  {
    id: 7,
    date: new Date("2020-12-08"),
    title: "Workshop #1",
    place: "Auditorium",
    description:
      "Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla",
    description2:
      "Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla",
    image: "",
  },
  {
    id: 8,
    date: new Date("2020-12-05"),
    title: "Workshop #1",
    place: "Auditorium",
    description:
      "Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla",
    description2:
      "Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla, Tutoriel sur blablablabla",
    image: "",
  },
];

const generator = (month: number) => {
  return function () {
    var newArray = eventsData.filter(function (evenement) {
      return evenement.date.getMonth() === month;
    });
    return newArray;
  };
};


const dateSort = (a: Event, b: Event) => {
  return new Date(a.date).getTime() - new Date(b.date).getTime();
}


export const autumnEvents = [
  {
    month: "Septembre",
    events: () => {
      const septemberEvents = generator(8);
      return septemberEvents().sort(dateSort);
    },
  },

  {
    month: "Octobre",
    events: () => {
      const octoberEvents = generator(9);
      return octoberEvents().sort(dateSort);
    },
  },

  {
    month: "Novembre",
    events: () => {
      const novemberEvents = generator(10);
      return novemberEvents().sort(dateSort);
    },
  },

  {
    month: "Décembre",
    events: () => {
      const decemberEvents = generator(11);
      return decemberEvents().sort(dateSort);
    },
  }
];

export const formatDate = (dateObj: Date) => {
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  return new Intl.DateTimeFormat("fr", options).format(dateObj);
};

export default eventsData;
