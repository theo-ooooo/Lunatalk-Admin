import { useParams } from 'react-router'

import { useQuery } from '@tanstack/react-query'
import { memberQueries } from '../../queries'
import MemberProfileCard from './MemberProfileCard'
import LoadingState from '@/components/feedback/LoadingState'

export default function MemberDetailSection() {
  const { id } = useParams()
  const { data: member, error, isPending } = useQuery(memberQueries.detail(Number(id)))

  if (isPending) return <LoadingState message="회원 정보를 불러오는 중입니다..." />

  if (error) return <p className="text-destructive py-12 text-center">불러오기 실패</p>

  if (!member) return <p>존재하지 않는 회원입니다.</p>

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">회원 상세</h1>
      <MemberProfileCard member={member} />
    </>
  )
}
