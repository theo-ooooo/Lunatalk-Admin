import PageHeader from '@/components/shared/PageHeader'
import ProductCreateForm from '../components/ProductCreateForm'

export default function ProductCreatePage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <PageHeader title="상품 등록" description="새로운 상품을 등록합니다." backTo="/products" backLabel="상품 목록" />
      <ProductCreateForm />
    </div>
  )
}
