
import {
  mutliPlayerQuestionMachine,
  soloQuestionMachine,
  normalQuizMachine,
} from "../machines";
import { createActor, type ActorRefFrom } from "xstate";

export type * as QuestionT from "../machines/questions/setup";
export type * as QuizT from "../machines/quizzes/normal.machine";

export type QuizActorRef = ActorRefFrom<typeof normalQuizMachine>;

export type MutliPlayerQuestionMachine = ActorRefFrom<typeof mutliPlayerQuestionMachine>
export type SoloQuestionMachine = ActorRefFrom<typeof soloQuestionMachine>
// TODO: Add more via unions when actors are added
export type QuestionActorRef =
  | ActorRefFrom<MutliPlayerQuestionMachine>
  | SoloQuestionMachine;

