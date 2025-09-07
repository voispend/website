import React from 'react'


const FALLBACK = `data:image/svg+xml;utf8,${encodeURIComponent(
`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 1600'><rect width='100%' height='100%' fill='%23f1f5f9'/><g fill='%2394a3b8' font-family='Inter,Arial' text-anchor='middle'><text x='50%' y='48%' font-size='28'>Image not found</text><text x='50%' y='54%' font-size='18'>Place file in /public/assets</text></g></svg>`
)}`


export type SafeImgProps = React.ImgHTMLAttributes<HTMLImageElement>
export function SafeImg({ onError, ...props }: SafeImgProps){
return <img {...props} onError={(e) => { const el = e.currentTarget as HTMLImageElement; if (el.src !== FALLBACK) el.src = FALLBACK; onError?.(e) }} />
}