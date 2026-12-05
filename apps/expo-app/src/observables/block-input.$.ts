import { observable } from '@legendapp/state';
import question$ from './question.$';
import type { QuestionEnity, Block } from './types';


export interface BlockStore extends QuestionEnity {
  initialBlocks: Block[];
  top: Block[];
  bottom: Block[];
  initialize: (initialBlocks: Block[]) => void;
  toggleBlock: (block: Block, currentPosition: 'top' | 'bottom') => void;
  
}
export const blockInput$ = observable<BlockStore>({
  initialBlocks: [],
  top: [],
  bottom: [],
  initialize: (initialBlocks) => {
    blockInput$.assign({
      initialBlocks, // To remeber the initial blocks when reset
      bottom: initialBlocks,
      top: [],
    });
  },
  toggleBlock: (block: Block, currentPosition: 'top' | 'bottom') => {
    if (currentPosition === 'top') {
      const idx = blockInput$.top.findIndex((b) => b.id === block.id);
      blockInput$.top[idx].delete();

      blockInput$.bottom.push(block);
    } else {
      const idx = blockInput$.bottom.findIndex((b) => b.id === block.id);
      blockInput$.bottom[idx].delete();

      blockInput$.top.push(block);
    }
  },
  submit: () => {
    question$.send({
      type: 'USER_INPUT',
      payload: blockInput$.top.map(b=>b.data).join(" "),
    });
  },
  reset: () => {
    blockInput$.assign({
      top: [],
      bottom: blockInput$.initialBlocks.peek(), // TODO: maybe add [...]? need to test
    });
  },
});


export default blockInput$;
