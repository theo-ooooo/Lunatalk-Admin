import { useSuspenseQuery } from '@tanstack/react-query'
import { memberQueries } from '../../queries'
import MemberProfileCard from './MemberProfileCard'

export default function MemberDetailSection({ memberId }: { memberId: number }) {
  const { data: member } = useSuspenseQuery(memberQueries.detail(memberId))

  return (
    <>
      <h1 className="text-3xl font-bold mb-6">회원 상세</h1>
      <MemberProfileCard member={member} />
    </>
  )
}
