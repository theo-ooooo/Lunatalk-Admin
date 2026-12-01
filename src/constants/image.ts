const IMAGE_BASE_URL = 'https://lunatalk-images.s3.ap-northeast-2.amazonaws.com'

// 서버가 내려주는 S3 이미지 경로(imageUrl·imagePath)를 표시용 전체 URL 로 바꾼다
export function toImageUrl(path: string) {
  return `${IMAGE_BASE_URL}/${path}`
}
