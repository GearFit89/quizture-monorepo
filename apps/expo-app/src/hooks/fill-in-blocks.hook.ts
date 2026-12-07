import { useState, useCallback, useMemo, useContext } from 'react';
import { FillInBlocksContext } from '@/context';
import type { Block } from './blocks.hook';
interface BlockStateProps {
  // The initial state of the blocks, which is an array of block IDs that should be in the bottom position.
  initialBlocks: Block<string>[];
  initialWords: Word[];
  totalWords: number;
}
export function useBlocksState({
  initialBlocks,
  initialWords,
  totalWords,
}: BlockStateProps) {
  const initialSlots = Array(totalWords).fill(null);
  initialWords.forEach((w) => {
    const slotIndex = w.index;
    if (slotIndex < 0 || slotIndex >= totalWords) {
      return;
    }
    initialSlots[slotIndex] = w;
  });

  const [blocksState, setBlocksState] = useState<FillInBlocksState>({
    slots: initialSlots,
    bottom: initialBlocks,
  });
  const removeBlockFromSlot = useCallback((block: Block<string>) => {
    setBlocksState((prevState) => {
      const newSlots = prevState.slots.map((b) =>
        b?.id === block.id ? null : b,
      );

      return {
        ...prevState,
        slots: newSlots,
        bottom: [...prevState.bottom, block],
      };
    });
  }, []);

  const addBlockToSlot = useCallback((block: Block<string>) => {
    setBlocksState((prevState) => {
      const newSlots = [...prevState.slots];

      const emptyIndex = newSlots.indexOf(null);

      if (emptyIndex === -1) {
        return prevState;
      }

      newSlots[emptyIndex] = block;

      return {
        ...prevState,
        slots: newSlots,
        bottom: [...prevState.bottom.filter((b) => b.id !== block.id)],
      };
    });
  }, []);

  const toggleBlock = useCallback(
    (block: Block<string>, currentPosition: 'top' | 'bottom') => {
      return currentPosition === 'bottom'
        ? addBlockToSlot(block)
        : removeBlockFromSlot(block);
    },
    [addBlockToSlot, removeBlockFromSlot],
  );

  return {
    blocksState,
    toggleBlock,
    setBlocksState,
  };
}
export interface FillInBlocksState {
  slots: Slots;
  bottom: Block<string>[];
}
export interface Word {
  id: string;
  data: string;
  index: number;
}
export type Slots = Array<Block<string> | null | Word>;

export function useFillInBlocks() {
  const context = useContext(FillInBlocksContext);
  if (!context) {
    throw new Error(
      'useFillInBlocks must be used within a FillInBlocksProvider',
    );
  }
  return context;
}
