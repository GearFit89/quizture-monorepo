import { observable } from '@legendapp/state';
import question$ from './question.$';
import { QuestionEnity } from './types';

export interface TextStore extends QuestionEnity {
 value:string;
  initialize: () => void;
  
  
}
export const textInput$ = observable<TextStore>({
  value: "" ,
  initialize: () => {
    textInput$.assign({
     value: ""
    });
  },
  
  submit: () => {
    question$.send({
      type: 'USER_INPUT',
      payload: textInput$.value.peek(),
    });
  },
  reset: () => {
    textInput$.assign({
      value: "" 
    });
  },
});


export default textInput$;
