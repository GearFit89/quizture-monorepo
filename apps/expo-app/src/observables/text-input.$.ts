import { observable } from '@legendapp/state';
import question$ from './question.$';
import { QuestionEnity } from './types';

export interface TextStore extends QuestionEnity {
  value: string;
  update: (char: string) => void;
}
export const textInput$ = observable<TextStore>({
  value: '',
  initialize: () => {
    textInput$.value.set('');
  },
  update: (char: string) => {
    textInput$.value.set((val) => val + char);
  },
  submit: () => {
    question$.send({
      type: 'USER_INPUT',
      payload: textInput$.value.peek(),
    });
  },
  reset: () => {
   textInput$.value.set('')
  },
});

export default textInput$;
