'use client'

import dynamic from 'next/dynamic'

// Рисунок весит 44 КБ, а содержимое not-found Next прикладывает к каждой странице.
// Поэтому сам рисунок грузится отдельно и только на странице 404
export const NotFoundImage = dynamic(
	() => import('./NotFoundDrawing').then(module => module.NotFoundDrawing),
	{ loading: () => <div className='mx-auto h-56 sm:h-64' /> }
)
