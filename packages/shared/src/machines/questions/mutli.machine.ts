
import baseQuestionMachineConfig, {
  type QuestionMachineConfig,
} from "./config";
import questionMachineSetup from "./setup";

const mutliPlayerQuestionMachine = questionMachineSetup.createMachine({
  ...baseQuestionMachineConfig,
  states: {
    ...baseQuestionMachineConfig.states,
    DisplayQuestion: {
      initial: "DisplayQuestionHead",
      states: {
        DisplayQuestionHead: {
          after: {
            timeBetweenHeadAndStart: {
              target: "DisplayQuestionStart",
            },
          },
          entry: {
            type: "displayHead",
          },
        },

        DisplayQuestionStart: {
          after: {
            timeBetweenStartAndQuestionChars: {
              target: "WaitingForJump",
            },
          },
          entry: {
            type: "displayStart",
          },
        },

        WaitingForJump: {
          initial: "DisplayChars",
          on: {
            JUMP: {
              target: "question.WaitingForInput",
              actions: "setActiveUser",
            },
          },
          states: {
            DisplayChars: {
              after: {
                timeBetweenChars: [
                  {
                    target: "CharsDone",
                    guard: {
                      type: "isCharsDone",
                    },
                  },
                  {
                    reenter: true,
                    target: "DisplayChars",
                  },
                ],
              },
              entry: {
                type: "displayChar",
              },
            },
            CharsDone: {
              after: {
                timeBeforeQuestionSkip: { target: "#question:normal.Done" },
              },
            },
          },
        },
      },
    },
  },
} satisfies QuestionMachineConfig);

export default mutliPlayerQuestionMachine;
