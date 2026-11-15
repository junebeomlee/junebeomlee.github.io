import { useEffect, useRef } from 'react'

// giscus: GitHub Discussions 기반 댓글. 설정값은 https://giscus.app 에서 확인 가능
const config = {
  'data-repo': 'junebeomlee/junebeomlee.github.io',
  'data-repo-id': 'R_kgDOJzrxXg',
  'data-category': 'Announcements',
  'data-category-id': 'DIC_kwDOJzrxXs4DLKgA',
  // 해시 라우팅이라 pathname 매핑을 쓸 수 없어, 글마다 고유 키(term)로 매핑
  'data-mapping': 'specific',
  'data-strict': '1',
  'data-reactions-enabled': '1',
  'data-emit-metadata': '0',
  'data-input-position': 'top',
  'data-theme': 'light',
  'data-lang': 'ko',
  'data-loading': 'lazy',
}

export function Comments({ term }: { term: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const script = document.createElement('script')
    script.src = 'https://giscus.app/client.js'
    script.async = true
    script.crossOrigin = 'anonymous'
    for (const [k, v] of Object.entries(config)) script.setAttribute(k, v)
    script.setAttribute('data-term', term)
    el.appendChild(script)
    return () => { el.innerHTML = '' }
  }, [term])
  return <section className="comments" aria-label="댓글"><div ref={ref} /></section>
}
