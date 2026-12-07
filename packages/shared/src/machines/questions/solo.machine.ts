import { createMachine } from "xstate";
import questionMachineConfig  from "./config";
import questionMachineSetup from "./setup";

const soloQuestionMachine = questionMachineSetup.createMachine(
  questionMachineConfig,
);

export default soloQuestionMachine;
