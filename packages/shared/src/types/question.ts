import { BIBLE_BOOKS } from "../utils";

export interface RefObject {
  book: string;
  chapter: string;
  verse: string;
  verseRange?: string;
}
export type BibleKey = keyof typeof BIBLE_BOOKS;

export interface AppFilterCriteria {
  month: string[];
  flight: string[];
  bookRange: BookRange;
  difficulty?: string[];
  type: string[];
}

export type FilterCriteria<T = BaseQuestion> = {
  [K in keyof T]?: Array<NonNullable<T[K]>> | null;
} & {
  bookRange: BookRange;
};
export type BookRange = Partial<Record<BibleKey, string[]>>;

export type QuestionType = 'ftv'|'quote'|'question'|'SQ'
export interface BaseQuestion {
  id: number;
  book: string;
  chapter: string;
  verse: string;
  type: QuestionType

  verseRange?: string;
}
export interface AppQuestion extends BaseQuestion {
  flight?: string;
  month?: string;

  question?: string;
  answer?: string;

  difficulty?: number;
}

export interface VerseQuestion extends AppQuestion {
  ref?: string; // Bible refence (book chapter:verse)
  type: "ftv" | "quote";
  numVerse?: number;
}
export interface FTVQuestion extends VerseQuestion {
  type: "ftv";
  stopAtWord: number; // The word at which the question stops
}

export interface QuoteQuestion extends VerseQuestion {
  type: "quote";
  includeRef?: boolean;
  strictLevel?: number;
}
export interface NormalQuestion extends AppQuestion {
  answer: string;
  question: string;
  type: "question";
}

export type Question = NormalQuestion | FTVQuestion | QuoteQuestion;

export type QuizQuestionState = "none" | "correct" | "incorrect" | "skipped";
export type QuizQuestionVariant =
  "text" | "blocks" | "mutliBlocks" | "choice" | "fillIn";
export interface BaseQuizQuestion {
  state?: QuizQuestionState;
  body: string;
  head: string;
  answer: string;
  id: number; // This is the id for the actual question
  owner?: string; // The user who answered
  typedAnswers?: string[];
  variant: QuizQuestionVariant;
}
export interface TextQuestion extends BaseQuizQuestion {
  variant: "text";
}
export interface Pairs<TMatch> {
  right: Array<TMatch>;
  left: Array<TMatch>;
}

export interface BlocksQuestion<TBlock = string> extends BaseQuizQuestion {
  randomWords: string[];
  
  variant: "blocks";
}

export interface ChoiceQuestion extends BaseQuizQuestion {
  choices: string[];
  variant: "choice";
}
export interface FillInQuestion<TBlock = string> extends BaseQuizQuestion {
  totalBlank: number;
  
  variant: "fillIn";
}

export type QuizQuestion =
  FillInQuestion | ChoiceQuestion | TextQuestion | BlocksQuestion;


  

