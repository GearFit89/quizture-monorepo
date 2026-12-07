import { Quizzes } from "../quizzes";
import type { QuizQuestionVariant, QuestionType } from "./question";

type QuizType = "solo" | "multiplayer";


export interface Quiz {
    id: string;
    mode : QuizType

}




export type QuizKey = keyof typeof Quizzes

export type QuizMode = "SOLO"|"VS"


export type DifficultyLevel = "easy" | "medium" | "hard" | "superHard";

 
export interface VariantMapItem {
    variant: QuizQuestionVariant;
    type: QuestionType;
}

 export interface QuizSettings {
    timerLength: number;
 }