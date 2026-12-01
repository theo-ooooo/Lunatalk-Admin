import { instance } from '@/lib/api'
import type { Category, CategoryCreateRequest, CategoryUpdateRequest } from './types'

export async function getCategories(): Promise<Category[]> {
  const { data } = await instance.get('/categories')
  return data.data
}

export async function getCategory({ categoryId }: { categoryId: number }): Promise<Category> {
  const { data } = await instance.get(`/categories/${categoryId}`)
  return data.data
}

export async function createCategory({ categoryName, visibility }: CategoryCreateRequest): Promise<void> {
  await instance.post('/categories/create', { name: categoryName, visibility })
}

export async function updateCategory({ categoryId, categoryName, visibility }: CategoryUpdateRequest): Promise<void> {
  await instance.put(`/categories/${categoryId}`, { name: categoryName, visibility })
}

export async function deleteCategory(categoryId: number): Promise<void> {
  await instance.delete(`/categories/${categoryId}`)
}
