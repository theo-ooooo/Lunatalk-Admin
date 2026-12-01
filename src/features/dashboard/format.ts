export const formatNumber = (num: number) => new Intl.NumberFormat('ko-KR').format(num)

export const formatCurrency = (num: number) => `${new Intl.NumberFormat('ko-KR').format(num)}원`
