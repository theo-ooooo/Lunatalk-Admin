import { useSuspenseQuery } from '@tanstack/react-query'
import { exhibitionQueries } from '../queries'
import ResultCount from '@/components/shared/ResultCount'
import ExhibitionTable from './ExhibitionTable'

export default function ExhibitionListSection() {
  const { data: exhibitions } = useSuspenseQuery(exhibitionQueries.list())

  return (
    <div>
      <ExhibitionTable exhibitions={exhibitions} />
      {exhibitions.length > 0 && <ResultCount count={exhibitions.length} className="mt-3" />}
    </div>
  )
}
