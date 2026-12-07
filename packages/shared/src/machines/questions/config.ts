import { questionMachineSetup, QuestionMachineContext } from "./setup";

export type QuestionMachineConfig = Parameters<
  typeof questionMachineSetup.createMachine
>[0];
const baseQuestionMachineConfig = {
  /** @xstate-layout N4IgpgJg5mDOIC5QEcCucAuBLA9gOwTxwCcBbAQwBsA6AES1gAdLyBPARXVm3wAkxyEAMQAPbuQxhq5AGaTiACmykwAITAYA7mDB5+ggIJ4IAZQzliGAJRC0mXASJkqdBszad7fARADaABgBdRFBGHFgsHjwQkBFEACYAVgBGan8AFgA2AA5sgHYAZkz0vIzkzIAaEFZEZP9MtP8m-2zk8qy8zIBfLqq7bgdCEgoaeiYWDi4oswsMUXFJaTkwRWU1DW1dGcsjCE8B-ABhAAsLWBt+qKHnUbcJ-enzSwDgpBAwiKiYuIRS1PT4slcnlWn8ilUagg6g1mk1Wu1Mp0en0poMnCNqAB1ciRLB4KAAMRIAClUKRGEJiQBVACyAAUXjEPrj8N9ENkAJz+NIcgp5DmcgqJEoQxDpZJ5ahZXKZRJ5IEFBXIkCXNHDFzY3H4onEUnk1zjNgnM7zcyLWTyJRYFTqLQ6PDG4jnWyo-DXDGa7DaklkxgG9ysR2wRlvZlfN4-AocxLUFKJYrpRIFKMJ0W-FLUPmJerxAr+DnpdK85Wqt3ojU4r2En36sYBoOmiRSC0rK02jb2oMXV2OdU0T146u633+iZB3zJV6hcIs6IR9l5NOI9KZvLZpP+NfZRKJDklnvuitaod6v1B2j4MCN83LVbW9YyEhgB4OEwAaywjG7Xl7NyxlcHHVT2oc9LxDadPgcNkEE5bl8z5AVeWFRdqkQNdUizHM8wLdJOX3H9D37ADvWIABJPBGFQOYxDNZtbzbMAqTwbBKHIgBjEhiDANjrBdAjyyI48dXIyiMHA94Z3DUAfmSeMOWoHI1w5coCniVpoyXVTqGSJJ-F3AFOkSfJ8IOX8PWIocRKo-9jyEKkTAAUQAJQAfVIgA5OkqQAFXEsMoPnKEgUlQpCwKbJ0ijTl4jTHcCljTIkm3dJ-HiTcdJMq4BJsqthIo6yTm4j98SsuYPMOAB5JynIcw5fKCJlJIC6TajkhT8l3FS1OSDTUIQFJuULfllPiDkOXlIzMrVP8BxI0qQOOIrB1KoRKuq2r6qnCTINZQLZMyeTFM6zJVPUxI00TeSC2GnJ4kyVLSjyKayz7HLAJIebCrY4qoBW7ynIATRcgwAHEDA8vymt2lqoXFGM1zu7NlMS3c0zUmMeuyfwhXhPISgKZ6zKPXKPvyjAFqWkqyaEf6gdB8H3InLb-Oh2JEGjbIFMybmed5xE01k7k+eF7m916FUD2y2bLLJ6hvOIVgDCgHE8CEGqCXshyXJq2nIZ2ucYYAWh09IBb0xomiyRMre3J7xdLInBJJsjZflxXlbxNWHN1hrQyhg22YQO7tNOnTzr642ChXEXhbFlF+Ne6W8tEuWFaVlWvd1ydGv16D4lGzNkyL4ui9NvqMzGyuq+rwnCOodjOO4uZ3IcgANTac9naDEhivq2iFagOvqe7ykKNpa+yw5G54oQW-bvWu8CxKze3VdswmyKMjuifXqn4guJnnXAYXqTA8NlK00N+6enFogIDgGIHcIzvT5+Y28l7yFDewrmY+5u346mTrnWe4PZ9AQBfs1QOAI0ytFjM0K2wpijbkSDvP8ICPA9m2BgSBrMfhFhXEPDIAp-DJAKLA-4ldErZHCndfO3R7aS0ThZICvpcEB0jByWK2QGhDw3FuHcccJYJxmiwmsfoMGBlOE6dh0FkiRWoFyRK914zhQ6mmD+vC1x6VyFGSK8o0HmSEuIhaZwLx4DALIwKH9Ug5h3NkeIiY9KKg0dmNe9R+TCijDuQxxN3ou1ElYo2gJB6ImCuHL++d4jaT-jzIRT8pZiICdZaWQTA51DXNpXS8Z6jyKxuQvquEGhFGlPUBxHJHFkN8U7fxn1FrfWWmTNJMko7w1lKUFIWNoRl0hPjbSJCcZtDxoUapb05quzTh7AOLMOG1DIZzWUdRlJ1GBChSEqlolJjIQdeR2YsaylGQ3feTdmm1AqSuAUhYTrDx0g42KmS0o0PzsmAEilRl7wPjgv2uc9o2MHvpdS9Qiz80KbmRRuFUp3XGvkJIozzGWO+YvGG5QYykNUUmCKeiQWQh0vmLJKRxQnR7hFbIN8uhAA */
  context: ({ input }) => ({
    ...input,
    // Since currentAttempts is not required, this provides a fallback for it
    currentRetryAttempts: 0,
  }),
  id: "question",
  initial: "DisplayQuestion",
  states: {
    DisplayQuestion: {
      on: {
        DONE_QUESTION_DISPLAY: {
          target: "WaitingForInput",
        },
      },
      entry: {
        type: "displayHead",
      },
    },

    WaitingForInput: {
      initial: "Waiting",
      after: {
        timeUntilIncorrect: {
          target: "#question.Incorrect",
          guard: "isQuestionTimedGuard",
        },
      },
      states: {
        Waiting: {
          on: {
            USER_INPUT: {
              target: "CheckingInput",
            },
          

          },
        },

        CheckingInput: {
          on: {
            INCORRECT: {
              target: "#question.Incorrect",
            },

            CORRECT: {
              target: "#question.Correct",
            },

            TRY_AGAIN: [
              {
                target: "TryAgain",
                guard: "hasRetryAttempts",
                actions: "handleTryAgain",
              },

              {
                target: "#question.Incorrect",
                actions: "handleTryAgain",
              },
            ],
          },
          entry: {
            type: "checkInput",
          },
        },

        TryAgain: {
          entry: "incrementAttempts",
          on: {
            REFUSE_RETRY: {
              target: "#question.Incorrect",
              reenter: true,
            },

            RETRY: {
              target: "Waiting",
            },
          },
        },
      },
    },

    Incorrect: {
      entry: ["setQuestionStateIncorrect", "sendIncorrectToQuiz"],
      on: {
        NEXT: {
          target: "Done",
        },
      },
    },

    Correct: {
      entry: ["setQuestionStateCorrect", "sendCorrectToQuiz"],
      on: {
        NEXT: {
          target: "Done",
        },

        RETRY: {
          target: "WaitingForInput.Waiting",
          reenter: true,
        },
      },
    },

    Done: {
      entry: "endQuestion",
      type: "final",
    },
  },
} satisfies QuestionMachineConfig;

export default baseQuestionMachineConfig;
