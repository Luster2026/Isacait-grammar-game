export enum Difficulty {
  Beginner = "初级",
  Intermediate = "中级",
  Advanced = "高级"
}

export enum GrammarCategory {
  NonFiniteVerbs = "非谓语动词",
  RelativeClause = "定语从句",
  AdverbialClause = "状语从句",
  NounClause = "名词性从句",
  AbsoluteConstruction = "独立主格",
  Conjunctions = "连词辨析",
  Tense = "时态语态",
  Comparison = "比较级/最高级"
}

export interface Question {
  id: string;
  sentence: string; // Use "____" for blanks
  options: string[];
  correctAnswer: string;
  explanation: {
    rule: string;
    example: string;
    commonMistake: string;
    rewrites?: Record<string, string>; // Mapping of option to a correct sentence using that option
  };
  difficulty: Difficulty;
  category: GrammarCategory;
}

export interface UserAnswer {
  questionId: string;
  selectedAnswer: string;
  isCorrect: boolean;
}

export interface QuizState {
  questions: Question[];
  currentIndex: number;
  userAnswers: UserAnswer[];
  isFinished: boolean;
}
