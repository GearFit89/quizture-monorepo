import { checkAnswer } from "../../logic/answer-checker";
import type { QuizEvent } from "../quizzes/normal.machine";
import type { QuizQuestion, QuizQuestionState } from "../../types/question";
import { setup, sendParent, assign, enqueueActions } from "xstate";

const START_QUESTION_WORD = "Question: ";
export type QuestionEventState = "CORRECT" | "INCORRECT" | "TRY_AGAIN";

export interface QuestionMachineContext {
  question: QuizQuestion;
  userInput: string;
  timerLength: number;

  isQuestionTimed: boolean;

  type: string;

  state: QuizQuestionState;

  activeUser: string;
  // If the head is displayed, the value wil be cosumed by the UI,
  // as long as the mahince assigns the headDisplay.

  headDisplay?: string;
  startQuestion?: string;
  startQuestionDisplay?: string;

  incommingCharsArr: string[];
  displayedCharsArr: string[];

  maxRetryAttempts?: number;
  currentRetryAttempts?: number;
}
export type QuestionEvent<TContext = QuestionMachineContext> =
  | { type: "DISPLAY_CHAR" }
  | { type: "START_BODY_CHARS" }
  | { type: "CORRECT" }
  | { type: "INCORRECT" }
  | { type: "TRY_AGAIN" }
  | { type: "JUMP"; username: string }
  | { type: "USER_INPUT"; payload: string }
  | { type: "DISPLAY_DONE" }
  | { type: "NEXT" }
  | { type: "RETRY" }
  | { type: "REFUSE_RETRY" }
  | { type: "DONE_QUESTION_DISPLAY" };

export const questionMachineSetup = setup({
  types: {
    context: {} as QuestionMachineContext,
    input: {} as QuestionMachineContext,
    events: {} as QuestionEvent,
  },
  delays: {
    timeUntilIncorrect: ({ context }) => context.timerLength * 1000,
    timeBetweenChars: 300, // 300 milliseconds
    timeBetweenHeadAndStart: 50,
    timeBetweenStartAndQuestionChars: 100,

    timeBeforeQuestionSkip: 5000, // 5 seconds
  },
  actions: {
    displayHead: assign({
      headDisplay: ({ context }) => context.question.head,
    }),
    displayStart: assign({
      startQuestionDisplay: ({ context }) =>
        context.startQuestion ?? START_QUESTION_WORD,
    }),
    displayChar: assign(({ context }) => {
      const [nextChar, ...remainingChars] = context.incommingCharsArr;

      return {
        displayedCharsArr:
          nextChar === undefined
            ? context.displayedCharsArr
            : [...context.displayedCharsArr, nextChar],
        incommingCharsArr: remainingChars,
      };
    }),
    // updateSelected: assign({
    //   question: ({ context, event }) => {
    //     if (event.type !== "UPDATE_SELECTED" || !("selected" in event.payload))
    //       return context.question;

    //     return {
    //       ...context.question,
    //      // selected: event.payload.selected,
    //     };
    //   },
    // }),

    checkInput: enqueueActions(({ enqueue, context: ctx, event }) => {
      if (event.type !== "USER_INPUT") return;
      const userInput = event.payload;

      const result = checkAnswer(ctx.question.answer, userInput);

      
      enqueue.raise({
        type: result.EVENT, // The all caps event CORRECT| INCORRECT|TRY AGAIN
      });
      enqueue.assign({
        userInput,
      });
    }),
    sendIncorrectToQuiz: sendParent(
      ({ context }) =>
        ({
          type: "INCORRECT",
          activeUser: context.activeUser,
        }) satisfies QuizEvent,
    ),

    sendCorrectToQuiz: sendParent(
      ({ context }) =>
        ({
          type: "CORRECT",
          activeUser: context.activeUser,
        }) satisfies QuizEvent,
    ),

    endQuestion: sendParent(
      ({ context: ctx }) =>
        ({
          type: "NEXT",
          state: ctx.state,
          owner: ctx.activeUser,
          typedAnswer: ctx.userInput,
        }) satisfies QuizEvent,
    ),
    setActiveUser: assign(({ event }) => {
      if (event.type !== "JUMP") return {};
      return {
        activeUser: event.username, // send_ type: "JUMP", username }
      };
    }),
    handleTryAgain: sendParent(
      ({ context }) =>
        ({
          type: "TRY_AGAIN",
          activeUser: context.activeUser,
          typedAnswer: context.userInput,
        }) satisfies QuizEvent,
    ),
    incrementAttempts: assign({
      currentRetryAttempts: ({ context }) => context.currentRetryAttempts! + 1,
    }),
    setQuestionStateIncorrect: assign({ state: "incorrect" }),
    setQuestionStateCorrect: assign({ state: "correct" }),
  },

  guards: {
    isQuestionTimed: function ({ context }) {
      return context.isQuestionTimed;
    },
    isCharsDone: ({ context }) => {
      return context.incommingCharsArr.length === 0;
    },
    isQuestionTimedGuard: ({ context }) => {
      return context.isQuestionTimed;
    },
    hasRetryAttempts: ({ context }) => {
      return (
        (context.currentRetryAttempts ?? 0) <= (context.maxRetryAttempts ?? 1)
      );
    },
  },
});

export default questionMachineSetup;
