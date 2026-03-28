const featuredProjects = [
  {
    id: "01",
    title: "Aurora Commerce",
    summary: "브랜드 경험을 스토리텔링으로 풀어낸 패션 커머스 리디자인",
    year: "2025",
    tags: ["UI/UX", "Motion System", "Design Direction"]
  },
  {
    id: "02",
    title: "Monolith Dashboard",
    summary: "복잡한 데이터를 빠르게 읽히게 만든 SaaS 운영 대시보드",
    year: "2024",
    tags: ["Product Design", "Data UX", "Prototype"]
  },
  {
    id: "03",
    title: "Pulse Campaign",
    summary: "스크롤 인터랙션으로 전환율을 높인 프로모션 랜딩 페이지",
    year: "2024",
    tags: ["Landing Page", "Interaction", "Brand Experience"]
  }
];

const strengths = [
  "브랜드 감도를 살리는 비주얼 설계",
  "사용 흐름을 부드럽게 만드는 인터랙션",
  "빠르게 검증 가능한 프로토타입 제작"
];

const workflow = [
  {
    title: "Discover",
    text: "사용자 맥락과 서비스 목표를 빠르게 정리해 핵심 문제를 선명하게 잡습니다."
  },
  {
    title: "Shape",
    text: "와이어프레임, 무드, 인터랙션 방향을 연결해 경험의 톤을 결정합니다."
  },
  {
    title: "Refine",
    text: "마이크로 인터랙션과 디테일을 다듬어 오래 기억되는 화면으로 완성합니다."
  }
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Interactive Portfolio / Seoul Based Designer</p>
          <h1>
            감각적인 화면에
            <br />
            움직임을 더해
            <br />
            기억되는 경험을 만듭니다.
          </h1>
          <p className="hero-text">
            한 페이지 안에서 브랜드, 작업 방식, 프로젝트 인상을 자연스럽게
            보여주는 포트폴리오입니다. 스크롤과 호버만으로도 충분히 풍부한
            인터랙션을 전달하도록 설계했습니다.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-link">
              View Projects
            </a>
            <a href="#contact" className="secondary-link">
              Let&apos;s Talk
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="status-pill">
            <span className="status-dot" />
            Open for freelance projects
          </div>

          <div className="hero-grid">
            <div>
              <span className="muted-label">Focus</span>
              <strong>UI/UX & Brand-led Web</strong>
            </div>
            <div>
              <span className="muted-label">Selected</span>
              <strong>12 projects in the last 2 years</strong>
            </div>
            <div>
              <span className="muted-label">Location</span>
              <strong>Seoul, South Korea</strong>
            </div>
            <div>
              <span className="muted-label">Stack</span>
              <strong>Figma, Framer, Next.js</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="marquee" aria-label="strengths">
        <div className="marquee-track">
          {strengths.concat(strengths).map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </section>

      <section className="section-block intro-block">
        <div className="section-heading">
          <p className="eyebrow">About</p>
          <h2>시선을 끄는 것에서 끝나지 않고, 머무르게 만드는 화면을 설계합니다.</h2>
        </div>
        <div className="intro-copy">
          <p>
            저는 브랜드의 첫인상과 사용자의 실제 흐름 사이를 연결하는 디자이너입니다.
            보기 좋은 레이아웃에만 머물지 않고, 정보가 자연스럽게 읽히고 행동으로
            이어지는 흐름까지 함께 만듭니다.
          </p>
          <p>
            이 포트폴리오는 DB 없이도 충분히 풍부한 경험을 줄 수 있도록 구성한
            싱글 페이지 예시입니다. 콘텐츠는 단순하지만 화면 전환, 깊이감, 타이포
            리듬으로 몰입감을 높였습니다.
          </p>
        </div>
      </section>

      <section id="projects" className="section-block">
        <div className="section-heading">
          <p className="eyebrow">Featured Work</p>
          <h2>프로젝트 카드에 커서를 올리면 분위기가 바뀌는 방식으로 작업의 결을 보여줍니다.</h2>
        </div>

        <div className="project-list">
          {featuredProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <div className="project-meta">
                <span>{project.id}</span>
                <span>{project.year}</span>
              </div>
              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
              </div>
              <div className="tag-row">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block process-block">
        <div className="section-heading">
          <p className="eyebrow">Workflow</p>
          <h2>짧은 호흡의 프로젝트에서도 방향성과 완성도를 동시에 가져가는 방식입니다.</h2>
        </div>

        <div className="workflow-grid">
          {workflow.map((item, index) => (
            <article className="workflow-card" key={item.title}>
              <span className="workflow-index">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block contact-block" id="contact">
        <p className="eyebrow">Contact</p>
        <h2>브랜드 경험이 살아 있는 포트폴리오나 랜딩 페이지가 필요하다면 함께 만들 수 있어요.</h2>
        <div className="contact-row">
          <a href="mailto:hello@minaatelier.design" className="contact-link">
            hello@minaatelier.design
          </a>
          <a href="https://www.behance.net" className="contact-link">
            Behance
          </a>
          <a href="https://www.instagram.com" className="contact-link">
            Instagram
          </a>
        </div>
      </section>
    </main>
  );
}
