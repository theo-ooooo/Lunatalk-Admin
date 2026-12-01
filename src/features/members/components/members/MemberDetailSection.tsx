import { useSuspenseQuery } from '@tanstack/react-query'
import { memberQueries } from '../../queries'
import MemberProfileCard from './MemberProfileCard'

export default function MemberDetailSection({ memberId }: { memberId: number }) {
  const { data: member } = useSuspenseQuery(memberQueries.detail(memberId))

  return <MemberProfileCard member={member} />
}
