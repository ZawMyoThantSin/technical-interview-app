"use client"

export interface Question {
  id: string
  question: string
  options: {
    A: string
    B: string
    C: string
    D: string
  }
  correctAnswer: string
  category: string
  language: "en" | "fr"
}

export const questions: Question[] = [
  // Java Questions - English
  {
    id: "java-1-en",
    question: "What is the main difference between an interface and an abstract class in Java?",
    options: {
      A: "Interfaces can have method implementations, abstract classes cannot",
      B: "Abstract classes can have method implementations, interfaces cannot",
      C: "Interfaces can have constructors, abstract classes cannot",
      D: "Abstract classes can have final methods, interfaces cannot",
    },
    correctAnswer: "B",
    category: "java",
    language: "en",
  },
  {
    id: "java-2-en",
    question: "Which of the following is NOT a feature of Java?",
    options: {
      A: "Platform independence",
      B: "Automatic memory management",
      C: "Multiple inheritance of classes",
      D: "Object-oriented programming",
    },
    correctAnswer: "C",
    category: "java",
    language: "en",
  },

  // Java Questions - French
  {
    id: "java-1-fr",
    question: "Quelle est la principale différence entre une interface et une classe abstraite en Java?",
    options: {
      A: "Les interfaces peuvent avoir des implémentations de méthodes, les classes abstraites ne peuvent pas",
      B: "Les classes abstraites peuvent avoir des implémentations de méthodes, les interfaces ne peuvent pas",
      C: "Les interfaces peuvent avoir des constructeurs, les classes abstraites ne peuvent pas",
      D: "Les classes abstraites peuvent avoir des méthodes finales, les interfaces ne peuvent pas",
    },
    correctAnswer: "B",
    category: "java",
    language: "fr",
  },
  {
    id: "java-2-fr",
    question: "Laquelle des caractéristiques suivantes N'EST PAS une caractéristique de Java?",
    options: {
      A: "Indépendance de la plateforme",
      B: "Gestion automatique de la mémoire",
      C: "Héritage multiple des classes",
      D: "Programmation orientée objet",
    },
    correctAnswer: "C",
    category: "java",
    language: "fr",
  },

  // React Questions - English
  {
    id: "react-1-en",
    question: "What is the correct way to update state in a React functional component?",
    options: {
      A: "this.state = { count: this.state.count + 1 }",
      B: "setState({ count: state.count + 1 })",
      C: "setCount(count + 1)",
      D: "this.setState(count + 1)",
    },
    correctAnswer: "C",
    category: "react",
    language: "en",
  },
  {
    id: "react-2-en",
    question: "Which hook would you use to run code only when a component mounts?",
    options: {
      A: "useEffect(() => {}, [])",
      B: "useState(() => {})",
      C: "useCallback(() => {}, [])",
      D: "useMemo(() => {}, [])",
    },
    correctAnswer: "A",
    category: "react",
    language: "en",
  },

  // React Questions - French
  {
    id: "react-1-fr",
    question: "Quelle est la bonne façon de mettre à jour l'état dans un composant fonctionnel React?",
    options: {
      A: "this.state = { count: this.state.count + 1 }",
      B: "setState({ count: state.count + 1 })",
      C: "setCount(count + 1)",
      D: "this.setState(count + 1)",
    },
    correctAnswer: "C",
    category: "react",
    language: "fr",
  },
  {
    id: "react-2-fr",
    question: "Quel hook utiliseriez-vous pour exécuter du code uniquement lors du montage d'un composant?",
    options: {
      A: "useEffect(() => {}, [])",
      B: "useState(() => {})",
      C: "useCallback(() => {}, [])",
      D: "useMemo(() => {}, [])",
    },
    correctAnswer: "A",
    category: "react",
    language: "fr",
  },

  // PHP Questions - English
  {
    id: "php-1-en",
    question: "Which of the following is used to declare a constant in PHP?",
    options: {
      A: "const",
      B: "define()",
      C: "Both A and B",
      D: "constant()",
    },
    correctAnswer: "C",
    category: "php",
    language: "en",
  },

  // PHP Questions - French
  {
    id: "php-1-fr",
    question: "Lequel des éléments suivants est utilisé pour déclarer une constante en PHP?",
    options: {
      A: "const",
      B: "define()",
      C: "A et B",
      D: "constant()",
    },
    correctAnswer: "C",
    category: "php",
    language: "fr",
  },

  // Python Questions - English
  {
    id: "python-1-en",
    question: "What is the output of the following code: print(list(filter(lambda x: x > 5, [1, 3, 5, 7, 9])))?",
    options: {
      A: "[1, 3, 5]",
      B: "[7, 9]",
      C: "[5, 7, 9]",
      D: "[1, 3, 5, 7, 9]",
    },
    correctAnswer: "B",
    category: "python",
    language: "en",
  },

  // Python Questions - French
  {
    id: "python-1-fr",
    question: "Quel est le résultat du code suivant: print(list(filter(lambda x: x > 5, [1, 3, 5, 7, 9])))?",
    options: {
      A: "[1, 3, 5]",
      B: "[7, 9]",
      C: "[5, 7, 9]",
      D: "[1, 3, 5, 7, 9]",
    },
    correctAnswer: "B",
    category: "python",
    language: "fr",
  },

  // HTML/CSS Questions - English
  {
    id: "html-css-1-en",
    question: "Which CSS property is used to control the spacing between elements?",
    options: {
      A: "margin",
      B: "padding",
      C: "spacing",
      D: "gap",
    },
    correctAnswer: "A",
    category: "html-css",
    language: "en",
  },

  // HTML/CSS Questions - French
  {
    id: "html-css-1-fr",
    question: "Quelle propriété CSS est utilisée pour contrôler l'espacement entre les éléments?",
    options: {
      A: "margin",
      B: "padding",
      C: "spacing",
      D: "gap",
    },
    correctAnswer: "A",
    category: "html-css",
    language: "fr",
  },

  // SQL Questions - English
  {
    id: "sql-1-en",
    question: "Which SQL statement is used to extract data from a database?",
    options: {
      A: "EXTRACT",
      B: "SELECT",
      C: "GET",
      D: "OPEN",
    },
    correctAnswer: "B",
    category: "sql",
    language: "en",
  },

  // SQL Questions - French
  {
    id: "sql-1-fr",
    question: "Quelle instruction SQL est utilisée pour extraire des données d'une base de données?",
    options: {
      A: "EXTRACT",
      B: "SELECT",
      C: "GET",
      D: "OPEN",
    },
    correctAnswer: "B",
    category: "sql",
    language: "fr",
  },
]
