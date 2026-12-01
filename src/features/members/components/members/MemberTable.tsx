import { Users } from 'lucide-react'
import DataTable, { type DataTableColumn } from '@/components/shared/DataTable'
import EmptyState from '@/components/shared/EmptyState'
import type { Member } from '../../types'

const columns: DataTableColumn<Member>[] = [
  { key: 'memberId', header: 'ID', headerClassName: 'min-w-[60px] sm:w-[80px]', className: 'font-mono text-xs text-muted-foreground tabular-nums', cell: (member) => `#${member.memberId}` },
  { key: 'username', header: '로그인ID', headerClassName: 'min-w-[100px]', className: 'text-sm font-medium', cell: (member) => member.username },
  { key: 'nickname', header: '닉네임', headerClassName: 'min-w-[100px]', className: 'text-sm', cell: (member) => member.nickname },
  { key: 'email', header: '이메일', headerClassName: 'min-w-[150px]', className: 'text-sm text-muted-foreground', cell: (member) => member.email },
  { key: 'phone', header: '휴대폰번호', headerClassName: 'min-w-[100px]', className: 'text-sm text-muted-foreground tabular-nums', cell: (member) => member.phone },
  {
    key: 'createdAt',
    header: '가입일',
    headerClassName: 'min-w-[140px] sm:w-[180px]',
    className: 'text-sm text-muted-foreground tabular-nums',
    cell: (member) => new Date(member.createdAt).toLocaleString(),
  },
]

export default function MemberTable({ members }: { members: Member[] }) {
  return (
    <DataTable
      columns={columns}
      rows={members}
      rowKey={(member) => member.memberId}
      getRowHref={(member) => `/members/${member.memberId}`}
      getRowLabel={(member) => `${member.nickname || member.username} 회원 상세 보기`}
      empty={<EmptyState icon={Users} title="회원이 없습니다" />}
    />
  )
}
