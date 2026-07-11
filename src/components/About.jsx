import { profile, researchDirections, skillLevels, courses } from "../data/content"
import { useReveal } from "../hooks/useReveal"
import "./About.css"

export default function About() {
  const ref = useReveal()

  return (
    <section className="section about" id="about" ref={ref}>
      <div className="container">
        {/* Section header */}
        <div className="sec-head reveal">
          <div className="sec-head-left">
            <span className="eyebrow"><span className="accent">01</span> / 04 &nbsp;·&nbsp; ABOUT</span>
            <h2 className="sec-title font-display">个人简介</h2>
          </div>
          <p className="sec-sub font-mono">PROFILE · BACKGROUND</p>
        </div>

        <div className="about-grid">
          {/* Portrait + Quick Info */}
          <div className="about-portrait reveal reveal-delay-1">
            <div className="portrait">
              <img
                src={`${import.meta.env.BASE_URL}id-photo.jpg`}
                alt={profile.name}
                className="portrait-photo"
              />
            </div>
            <div className="about-quick-info">
              <div className="quick-info-item">
                <span className="quick-info-key">EMAIL</span>
                <a href={`mailto:${profile.email}`} className="quick-info-val">{profile.email}</a>
              </div>
              <div className="quick-info-item">
                <span className="quick-info-key">PHONE</span>
                <a href={`tel:${profile.phone}`} className="quick-info-val">{profile.phone}</a>
              </div>
              <div className="quick-info-item">
                <span className="quick-info-key">BIRTH</span>
                <span className="quick-info-val">{profile.birthDate}</span>
              </div>
              <div className="quick-info-item">
                <span className="quick-info-key">LOCATION</span>
                <span className="quick-info-val">{profile.location}</span>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="about-body reveal reveal-delay-2">
            {/* Name & Role */}
            <div className="about-header">
              <div className="about-role">
                <span className="about-role-dot" />
                {profile.role} · {profile.roleEn}
              </div>
              <h1 className="about-name font-display">{profile.name}</h1>
              <p className="about-name-en font-mono">{profile.nameEn}</p>
            </div>

            {/* Personal Statement */}
            <p className="about-statement">
              {profile.statement}
            </p>

            {/* Education */}
            <div className="about-section">
              <div className="about-section-head">
                <span className="about-section-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                    <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                  </svg>
                </span>
                <h3 className="about-section-title">教育背景</h3>
                <span className="about-section-en font-mono">EDUCATION</span>
              </div>
              <div className="about-edu-card">
                <div className="about-edu-main">
                  <div className="about-edu-school-wrap">
                    <h4 className="about-edu-school">{profile.school}</h4>
                    <span className="about-edu-college">{profile.college} · {profile.major}</span>
                    <div className="about-edu-tags">
                      {profile.schoolTags.map(t => (
                        <span key={t} className="edu-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                  <span className="about-edu-period font-mono">{profile.educationPeriod}</span>
                </div>
                <div className="about-edu-stats">
                  <div className="edu-stat">
                    <span className="edu-stat-val">GPA {profile.gpa}</span>
                    <span className="edu-stat-label font-mono">成绩</span>
                  </div>
                  <div className="edu-stat-divider" />
                  <div className="edu-stat">
                    <span className="edu-stat-val">排名 {profile.rank}</span>
                    <span className="edu-stat-label font-mono">专业</span>
                  </div>
                  <div className="edu-stat-divider" />
                  <div className="edu-stat">
                    <span className="edu-stat-val">均分 {profile.courseAvg}</span>
                    <span className="edu-stat-label font-mono">课程</span>
                  </div>
                  <div className="edu-stat-divider" />
                  <div className="edu-stat">
                    <span className="edu-stat-val">CET-4 {profile.cet4}</span>
                    <span className="edu-stat-label font-mono">英语</span>
                  </div>
                </div>
                <div className="about-edu-courses">
                  <span className="about-edu-courses-label font-mono">核心课程</span>
                  <div className="about-edu-courses-grid">
                    {courses.map(c => (
                      <span key={c.name} className="course-chip">
                        {c.name}
                        <em className="font-mono">{c.score}</em>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Research Directions */}
            <div className="about-section">
              <div className="about-section-head">
                <span className="about-section-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 18V5l12-2v13"/>
                    <circle cx="6" cy="18" r="3"/>
                    <circle cx="18" cy="16" r="3"/>
                  </svg>
                </span>
                <h3 className="about-section-title">研究方向</h3>
                <span className="about-section-en font-mono">RESEARCH AREAS</span>
              </div>
              <div className="about-research-list">
                {researchDirections.map((dir, i) => (
                  <div key={dir.index} className="research-row" style={{ animationDelay: `${i * 0.12}s` }}>
                    <span className="research-num font-mono">{dir.index}</span>
                    <div className="research-content">
                      <div className="research-row-head">
                        <h4 className="research-row-title">{dir.title}</h4>
                        <div className="research-progress-mini">
                          <div className="research-progress-fill" style={{ width: `${dir.progress}%` }} />
                        </div>
                      </div>
                      <p className="research-row-keywords font-mono">{dir.keywords}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Skills */}
            <div className="about-section">
              <div className="about-section-head">
                <span className="about-section-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6"/>
                    <polyline points="8 6 2 12 8 18"/>
                  </svg>
                </span>
                <h3 className="about-section-title">专业技能</h3>
                <span className="about-section-en font-mono">SKILLS</span>
              </div>
              <div className="skill-grid-mini">
                {skillLevels.map((skill, i) => (
                  <div key={skill.name} className="skill-item-mini" style={{ animationDelay: `${i * 0.06}s` }}>
                    <div className="skill-item-head">
                      <span className="skill-item-name">{skill.name}</span>
                      <span className="skill-item-pct font-mono">{skill.level}%</span>
                    </div>
                    <div className="skill-item-bar-bg">
                      <div className="skill-item-bar-fill" style={{ width: `${skill.level}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Other Info */}
            <div className="about-section">
              <div className="about-section-head">
                <span className="about-section-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                  </svg>
                </span>
                <h3 className="about-section-title">其他信息</h3>
                <span className="about-section-en font-mono">PROFILE</span>
              </div>
              <div className="about-other-grid">
                <div className="about-other-card">
                  <span className="about-other-label font-mono">兴趣爱好</span>
                  <div className="about-other-tags">
                    {profile.interests.map(it => (
                      <span key={it} className="about-interest-tag">{it}</span>
                    ))}
                  </div>
                </div>
                <div className="about-other-card">
                  <span className="about-other-label font-mono">性格特征</span>
                  <p className="about-traits">{profile.traits}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
