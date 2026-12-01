import PageHeader from '@/components/shared/PageHeader'
import ExhibitionForm from '../components/ExhibitionForm'
import { useCreateExhibition } from '../mutations'

export default function ExhibitionCreatePage() {
  const { mutate, isPending } = useCreateExhibition()

  return (
    <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
      <PageHeader title="기획전 등록" description="새로운 기획전을 등록합니다." backTo="/exhibitions" />
      <ExhibitionForm submitLabel="기획전 등록" pendingLabel="등록 중..." isSubmitting={isPending} onSubmit={(values) => mutate(values)} />
    </div>
  )
}
