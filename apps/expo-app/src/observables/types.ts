import type { QuizQuestionVariant } from '@bq/shared/types';

export interface Block<T = string> {
  id: string;
  data: T;
}
interface BaseQuizQuestionState {
  variant: QuizQuestionVariant;
}
export interface BlocksQuestionState<
  TBlock = string,
> extends BaseQuizQuestionState {
  top: Array<TBlock>;
  bottom: Array<TBlock>;
  variant: 'blocks';
}
export interface TextQuestionState extends BaseQuizQuestionState {
  value: string;
  variant: 'text';
}
export interface ChoiceQuestionState extends BaseQuizQuestionState {
  selectedChoice: string | null;
  variant: 'choice';
}

export interface FillInQuestionState<
  TBlock = string,
> extends BaseQuizQuestionState {
  slots: Array<TBlock | null>;
  top: Array<TBlock>;
  variant: 'fillIn';
}

export type QuizQuestionState =
  | BlocksQuestionState<Block>
  | FillInQuestionState<Block>
  | ChoiceQuestionState
  | TextQuestionState;

export interface QuestionEnity {
  initialize: (initial: any) => void;

  submit: () => void;
  reset: () => void;
}
