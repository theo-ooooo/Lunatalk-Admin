import PageHeader from '@/components/shared/PageHeader'
import ExhibitionForm from '../components/ExhibitionForm'
import { useCreateExhibition } from '../mutations'

export default function ExhibitionCreatePage() {
  const { mutate, isPending } = useCreateExhibition()

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <PageHeader title="기획전 등록" description="새로운 기획전을 등록합니다." backTo="/exhibitions" backLabel="기획전 목록" />
      <ExhibitionForm submitLabel="기획전 등록" pendingLabel="등록 중..." isSubmitting={isPending} onSubmit={(values) => mutate(values)} />
    </div>
  )
}
