import { useSuspenseQuery } from '@tanstack/react-query'
import { categoryQueries } from '../queries'
import ResultCount from '@/components/shared/ResultCount'
import CategoryTable from './CategoryTable'

export default function CategoryListSection() {
  const { data: categories } = useSuspenseQuery(categoryQueries.list())

  return (
    <div>
      <CategoryTable categories={categories} />
      {categories.length > 0 && <ResultCount count={categories.length} unit="개" className="mt-3" />}
    </div>
  )
}
