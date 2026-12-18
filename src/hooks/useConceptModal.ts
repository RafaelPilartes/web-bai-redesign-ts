import { useContext } from 'react'
import { ConceptModalContext } from './contexts'

export const useConceptModal = () => useContext(ConceptModalContext)
