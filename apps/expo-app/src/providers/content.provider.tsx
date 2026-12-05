import { useMemo } from 'react'
import { useContent, useLanguage } from '@/hooks'
import { ContentContext } from '@/context'

<<<<<<< HEAD
export function ContentProvider ({ children }: { children: React.ReactNode }) {
=======
import { ContentContext } from "@/context";


export function ContentProvider({ children }: { children: React.ReactNode }) {
>>>>>>> dbdb2c36fbd59b77bd5d5681b72dd912c266e73a
  // Pull language-specific content from the hook
  // const { content } = useContent()

  // const value = useMemo(() => ({ content }), [content]);

  return (
    <ContentContext.Provider value={{} as any}>
      {children}
    </ContentContext.Provider>
  )
}
