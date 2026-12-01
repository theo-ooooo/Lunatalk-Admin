import dayjs from 'dayjs'
import DescriptionList from '@/components/shared/DescriptionList'
import type { Member } from '../../types'

export default function MemberProfileCard({ member }: { member: Member }) {
  const displayName = member.nickname || member.username

  return (
    <section className="rounded-xl border bg-card shadow-xs">
      <div className="flex items-center gap-4 border-b p-4 sm:p-5">
        {member.profileImgUrl ? (
          <img src={member.profileImgUrl} alt="" className="size-14 shrink-0 rounded-full border object-cover" />
        ) : (
          <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-brand-soft text-lg font-semibold text-brand-soft-foreground" aria-hidden>
            {displayName.slice(0, 1)}
          </div>
        )}
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold">{displayName}</h2>
          <p className="truncate text-sm text-muted-foreground">{member.username}</p>
        </div>
      </div>
      <div className="p-4 sm:p-5">
        <DescriptionList
          items={[
            { label: '회원 ID', value: `#${member.memberId}`, className: 'font-mono text-[13px] font-normal' },
            { label: '전화번호', value: member.phone || '-', className: 'tabular-nums font-normal' },
            { label: '이메일', value: member.email || '-', className: 'font-normal' },
            { label: '가입일', value: dayjs(member.createdAt).format('YYYY-MM-DD HH:mm'), className: 'tabular-nums font-normal' },
          ]}
        />
      </div>
    </section>
  )
}
