import { useSuspenseQuery } from '@tanstack/react-query'
import { categoryQueries } from '../queries'
import CategoryTable from './CategoryTable'

export default function CategoryListSection() {
  const { data: categories } = useSuspenseQuery(categoryQueries.list())

  return <CategoryTable categories={categories} />
}
