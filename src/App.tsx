import { useEffect, useRef, useState } from 'react'
import './App.css'
import { Comments } from './Comments'

const projects = [
  { id: 'nollimi', name: '놀리미', english: 'NOLLIMI', category: 'PLAY & EXPERIMENT', mark: '↗', line: '작은 호기심에서 시작한, 놀리미.', description: '놀리미의 아이디어와 만들어가는 과정을 모아둘 공간입니다.', note: '서비스의 목적과 주요 기능, 실제 이용 링크를 정리할 예정입니다.' },
  { id: 'dakku', name: '다꾸', english: 'DAKKU', category: 'LIFE & CREATION', mark: '✳', line: '취향을 담아 만드는, 다꾸.', description: '다꾸 프로젝트의 생각과 시도를 차곡차곡 기록합니다.', note: '프로젝트 소개와 사용 흐름, 화면을 정리할 예정입니다.' },
  { id: 'island', name: '한강 무인도 표류기', english: 'ISLAND DIARY', category: 'STORY & ADVENTURE', mark: '≈', line: '이름만으로 시작되는 하나의 이야기.', description: '한강 무인도 표류기의 제작 과정과 이야기를 소개할 공간입니다.', note: '작품의 설정과 진행 방식, 제작 이야기를 정리할 예정입니다.' },
  { id: 'todocat', name: '투두캣', english: 'TODOCAT', category: 'DAILY & ROUTINE', mark: '✓', line: '매일의 작은 일에 담은, 투두캣.', description: '투두캣을 만들며 고민한 것과 바꿔나간 것을 남깁니다.', note: '핵심 기능과 이용 방법, 실제 서비스 링크를 정리할 예정입니다.' },
]
const posts = [
  { id: 'first', tag: '시작하는 기록', title: '만든 것들을 한곳에 모으기로 했다', summary: '프로젝트와 그 뒤의 생각을 담는 작은 공간의 시작.', body: '프로젝트 이름만 남기기보다 어떤 생각으로 시작했는지, 무엇을 바꾸었는지를 함께 담아보려 합니다. 이곳은 놀리미, 다꾸, 한강 무인도 표류기, 투두캣의 소개와 개발 기록을 모으는 공간입니다.' },
  { id: 'less', tag: '디자인 노트', title: '흑백으로, 필요한 것부터', summary: '이미지 없이도 프로젝트가 잘 보이는 화면을 생각하며.', body: '처음에는 이미지 없이 이름과 짧은 소개만으로 구성합니다. 흑백과 넉넉한 여백을 사용하고, 프로젝트를 살펴보는 흐름을 단순하게 만들었습니다. 실제 화면과 자세한 소개는 준비되는 대로 채울 예정입니다.' },
  { id: 'next', tag: '다음 할 일', title: '아직 채워갈 것이 더 많다', summary: '프로젝트 소개부터 실제 개발 일지까지, 다음의 목록.', body: '각 프로젝트의 정확한 소개, 현재 상태, 실제 이용 링크를 먼저 정리할 예정입니다. 이후 실제 작업에서 배운 점과 해결한 문제를 개발 일지로 남기려 합니다.' },
]
function App() {
  const [route, setRoute] = useState(window.location.hash.slice(1) || '/')
  const main = useRef<HTMLElement>(null)
  useEffect(() => {
    const change = () => { setRoute(window.location.hash.slice(1) || '/'); window.scrollTo(0, 0); main.current?.focus() }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  const project = projects.find(p => route === `/projects/${p.id}`)
  const post = posts.find(p => route === `/journal/${p.id}`)
  useEffect(() => { document.title = `${project?.name || post?.title || (route === '/journal' ? '개발 일지' : '작은 아이디어를 만드는 곳')} — J. STUDIO` }, [route, project, post])
  const isHome = route === '/'
  const journal = route.startsWith('/journal')
  return <>
    <a className="skip" href="#content" onClick={e => { e.preventDefault(); main.current?.focus() }}>본문으로 건너뛰기</a>
    <header className="header wrap"><a className="brand" href="#/" aria-label="J. Studio 홈">j<span>.</span><small>STUDIO / 개발자의 작업실</small></a><nav aria-label="주 메뉴"><a className={!journal && (isHome || project) ? 'active' : ''} aria-current={isHome ? 'page' : undefined} href="#/">프로젝트</a><a className={journal ? 'active' : ''} aria-current={route === '/journal' ? 'page' : undefined} href="#/journal">개발 일지 <span className="nav-count">03</span></a><a className={route === '/about' ? 'active' : ''} href="#/about">소개 <span aria-hidden="true">↗</span></a></nav></header>
    <main id="content" tabIndex={-1} ref={main} className="wrap">
      {isHome ? <>
        <section className="hero"><div className="eyebrow"><span className="dot"/> INDEPENDENT DEVELOPER · PERSONAL ARCHIVE</div><h1>작은 아이디어를<br/><span className="serif">쓸모 있는 경험으로.</span></h1><div className="hero-bottom"><p>궁금해서 시작하고, 직접 만들며 배웁니다.<br/>만들고 있는 프로젝트와 그 사이의 생각을 기록합니다.</p><a className="round-link" href="#/journal">기록 살펴보기 <span>↗</span></a></div><span className="hero-index" aria-hidden="true">IDEA → BUILD → REPEAT</span></section>
        <section className="projects"><div className="section-heading"><h2>만들고 있는 것들 <sup>04</sup></h2><span>SELECTED PROJECTS / 01—04</span></div><div className="project-grid">{projects.map((p, i) => <a href={`#/projects/${p.id}`} className={`project-card card-${i}`} key={p.id}><div className="card-top"><span>0{i + 1} / {p.category}</span><span className="card-arrow">↗</span></div><div className="project-art" aria-hidden="true"><span>{p.mark}</span><small>{p.english}</small></div><div className="card-title"><h3>{p.name}</h3><span className="pill">소개 준비 중</span></div><p>{p.description}</p><div className="card-footer">프로젝트 노트 <span>자세히 보기 →</span></div></a>)}</div><p className="editor-note">※ 프로젝트 소개는 임시 초안입니다. 실제 기능·진행 상태·이용 링크는 확인 후 업데이트합니다.</p></section>
        <section className="journal-preview"><div className="section-heading"><h2>만드는 과정의 기록</h2><a href="#/journal">모든 기록 보기 ↗</a></div>{posts.slice(0, 2).map((p, i) => <PostRow key={p.id} post={p} index={i}/>)}</section>
        <section className="closing"><span className="eyebrow">A LITTLE MORE ABOUT ME</span><h2>완성된 결과만큼,<br/>만들어가는 과정도 좋아합니다.</h2><a href="#/about">이 작업실에 대하여 ↗</a></section>
      </> : project ? <article className="detail"><a className="back" href="#/">← 프로젝트 목록</a><div className="eyebrow">PROJECT NOTE / {project.english}</div><h1>{project.name}</h1><p className="lead">{project.line}</p><div className="detail-mark" aria-hidden="true">{project.mark}<small>{project.english}</small></div><div className="reading"><span className="pill">임시 소개</span><h2>프로젝트에 대하여</h2><p>{project.description}</p><p>{project.note}</p><h2>다음으로 채울 이야기</h2><ul><li>이 프로젝트를 시작한 계기</li><li>실제 기능과 사용 방법</li><li>제작하면서 배운 점과 개선할 부분</li></ul><aside>현재 페이지는 소개 구조를 잡기 위한 초안입니다. 실제 기능이나 출시 여부를 의미하지 않으며, 서비스 링크는 준비 후 추가합니다.</aside><a className="text-link" href="#/journal">개발 일지 살펴보기 ↗</a><Comments key={project.id} term={`projects/${project.id}`}/></div></article> : route === '/journal' ? <section className="page"><div className="eyebrow">NOTES ON MAKING</div><h1>개발 일지<span className="small-star">✳</span></h1><p className="lead">만드는 중에 떠오른 생각, 작게 배운 것들.</p><div className="notice">아래 3개 글은 화면 구성을 위한 초안입니다. 실제 개발 기록은 앞으로 추가합니다.</div>{posts.map((p, i) => <PostRow key={p.id} post={p} index={i}/>)}</section> : post ? <article className="page reading post"><a className="back" href="#/journal">← 개발 일지 목록</a><div className="eyebrow">{post.tag} / 초안</div><h1>{post.title}</h1><p className="lead">{post.summary}</p><div className="notice">실제 개발 이력이 아닌, 사이트 구성을 위한 임시 글입니다.</div><p>{post.body}</p><a className="text-link" href="#/journal">다른 기록 보기 →</a><Comments key={post.id} term={`journal/${post.id}`}/></article> : <InfoPage route={route}/>}
    </main>
    <footer className="footer wrap"><div><a className="footer-logo" href="#/">j.</a><p>작은 시도들이 쌓이는 곳.</p><small>© {new Date().getFullYear()} J. STUDIO</small></div><nav aria-label="하단 메뉴"><a href="#/about">About</a><a href="#/privacy">Privacy</a><a href="#/contact">Contact ↗</a></nav><span className="footer-note">BUILT WITH CURIOSITY.</span></footer>
  </>
}
function PostRow({ post, index }: { post: typeof posts[number]; index: number }) { return <a className="post-row" href={`#/journal/${post.id}`}><span className="post-num">0{index + 1}</span><div><span className="post-tag">{post.tag} · 초안</span><h3>{post.title}</h3><p>{post.summary}</p></div><span className="post-arrow" aria-hidden="true">↗</span></a> }
function InfoPage({ route }: { route: string }) {
  const content: Record<string, { title: string; label: string; text: string[] }> = {
    '/about': { title: '작은 아이디어의 작업실.', label: 'ABOUT THIS SPACE', text: ['직접 만든 프로젝트를 소개하고, 만드는 과정에서의 생각을 남기는 개인 개발자 공간입니다.', '놀리미, 다꾸, 한강 무인도 표류기, 투두캣. 서로 다른 이름으로 시작한 시도를 한곳에 모았습니다.', '현재 프로젝트 설명과 개발 일지는 임시 초안입니다. 확인된 소개와 실제 기록으로 조금씩 채워가겠습니다. J. STUDIO는 임시 사이트 이름입니다.'] },
    '/privacy': { title: '개인정보 안내', label: 'PRIVACY / 현재 사이트 기준', text: ['현재 사이트에는 회원가입, 문의 입력 폼, 방문 분석 도구 또는 광고 스크립트가 없습니다. 댓글 기능을 제외하면 사이트 코드에서 개인정보를 입력받거나 별도 서버로 전송하지 않습니다.', '프로젝트·개발 일지 페이지의 댓글은 GitHub Discussions 기반의 giscus로 제공됩니다. 댓글을 작성하려면 GitHub 로그인이 필요하며, 작성한 댓글과 계정 정보는 GitHub 및 giscus의 정책에 따라 처리됩니다.', '이 사이트는 GitHub Pages 배포용 정적 사이트입니다. 호스팅 제공자의 서비스 운영 과정에서는 접속 정보가 처리될 수 있습니다.', '광고나 분석 도구를 도입할 경우 실제 데이터 처리 내용과 운영자 연락처를 확인해 이 안내를 먼저 업데이트할 예정입니다. 현재 카카오 애드핏은 연결되어 있지 않습니다.'] },
    '/contact': { title: '이야기를 나누는 곳.', label: 'CONTACT', text: ['문의 연락처를 준비하고 있습니다.', '공개할 이메일과 GitHub 주소가 정해지면 이곳에 연결할 예정입니다. 현재는 메시지를 접수하는 기능이 없습니다.'] },
  }
  const info = content[route]
  return <section className="page reading"><div className="eyebrow">{info?.label || '404 / PAGE NOT FOUND'}</div><h1>{info?.title || '페이지를 찾을 수 없습니다.'}</h1>{info?.text.map(t => <p key={t}>{t}</p>)}<a className="text-link" href="#/">프로젝트로 돌아가기 →</a></section>
}
export default App
