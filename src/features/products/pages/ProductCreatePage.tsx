import { Card } from '@/components/ui/card'
import PageHeader from '@/components/shared/PageHeader'
import ProductCreateForm from '../components/ProductCreateForm'

export default function ProductCreatePage() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <PageHeader title="상품 등록" description="새로운 상품을 등록합니다." backTo="/products" />
      <Card className="px-6">
        <ProductCreateForm />
      </Card>
    </div>
  )
}
