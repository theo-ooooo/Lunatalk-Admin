import { useSuspenseQuery } from '@tanstack/react-query'
import { exhibitionQueries } from '../queries'
import ExhibitionTable from './ExhibitionTable'

export default function ExhibitionListSection() {
  const { data: exhibitions } = useSuspenseQuery(exhibitionQueries.list())

  return <ExhibitionTable exhibitions={exhibitions} />
}
