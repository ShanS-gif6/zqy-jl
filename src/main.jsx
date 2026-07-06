import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Box,
  Clapperboard,
  Mail,
  MapPin,
  Phone,
  Play,
  Sparkles,
  Wand2,
} from 'lucide-react';
import './styles.css';

const profile = {
  name: '张权耀',
  roles: ['视频剪辑', 'AI 视觉设计', '3D 建模'],
  title: '南京传媒学院 · 数字媒体艺术 · 本科在读',
  location: '南京 · 可到岗',
  phone: '18251813985',
  email: '712044121@qq.com',
  intro:
    '南京传媒学院数字媒体艺术专业本科在读，专业成绩 4.0 / 4.6，位列专业前 3%。长期关注数字影像、三维视觉特效与视听语言表达，能够承担分镜设计、画面产出、视频剪辑、动效合成、音画同步与 3D 建模相关工作。',
  stats: [
    ['4.0 / 4.6', '专业成绩'],
    ['Top 3%', '专业排名'],
    ['6 类能力', '可独立完成'],
    ['6 个月', '可实习周期'],
  ],
};

const showcaseSlides = [
  {
    eyebrow: 'Welcome | 项目精选',
    title: 'AI 短剧制作',
    lead: '把分镜、剪辑与特效合成放进一条完整的制作链路里。',
    body:
      '围绕校园题材短片推进前期构思、画面生成、后期节奏与合成收尾，让 AI 辅助创作真正落到成片表达上。',
    cta: '查看短剧项目',
    detail: ['分镜设计', 'AI 视觉探索', '后期合成'],
    theme: 'theme-drama',
    index: '01',
  },
  {
    eyebrow: 'Visual Direction | 视觉表达',
    title: '东方古典影像',
    lead: '用统一的镜头语气和氛围系统，把古典意境做成连续的视觉叙事。',
    body:
      '从场景气质、色彩关系到镜头节奏，建立一套更偏影像化的东方审美呈现方式，让画面不仅漂亮，也能记住情绪。',
    cta: '查看风格项目',
    detail: ['风格设定', '内容整合', '镜头语言'],
    theme: 'theme-oriental',
    index: '02',
  },
  {
    eyebrow: 'Campus Media | 内容升级',
    title: '公众号视觉升级',
    lead: '把信息流页面做得更有秩序，也更有记忆点。',
    body:
      '在校园传播场景中梳理版式规范、封面节奏与图文表达，让公众号从“能发”变成“能看、能记、能统一输出”。',
    cta: '查看传播项目',
    detail: ['版式规范', '视觉包装', '内容呈现'],
    theme: 'theme-media',
    index: '03',
  },
];

const projects = [
  {
    type: 'AI Drama Production',
    title: 'AI 短剧制作项目',
    desc: '作为核心主创参与《校史》《教我如何不想她》两部短片制作，统筹分镜设计、画面产出、后期剪辑与特效合成，独立推进成片交付。',
    meta: '分镜 / 剪辑 / 特效合成',
    icon: Clapperboard,
  },
  {
    type: 'Visual Direction',
    title: '东方古典美学影像表达',
    desc: '结合古镇人文素材进行内容融合创作，将东方古典美学与历史场景转化为统一的人物、场景与镜头视觉风格。',
    meta: '美术风格 / 镜头语言 / 内容融合',
    icon: Wand2,
  },
  {
    type: 'Campus Media',
    title: '学院公众号视觉升级',
    desc: '担任文案与宣传岗位，主导公众号视觉风格升级，制定内容版式与视觉规范，提升页面呈现质感与标准化输出能力。',
    meta: '视觉规范 / 内容版式 / 宣传文案',
    icon: Box,
  },
];

const strengths = [
  ['视频后期', '熟练使用 AE、Pr 完成视频剪辑、动效合成与音画同步调整，能够优化画面节奏与成片观感。', Clapperboard],
  ['AI 工作流', '快速跟进视觉生成工具迭代，将 AI 视觉生成纳入制作流程，提升画面探索和项目产出效率。', Bot],
  ['三维建模', '熟练运用 Maya、C4D 等建模工具，能够为影像包装、场景呈现和视觉概念提供 3D 支撑。', Box],
  ['协作落地', '具备跨角色沟通协作能力，能够在创意、美术、后期与交付之间保持目标一致。', Sparkles],
];

function App() {
  return (
    <>
      <FloatingNav />
      <main>
        <Hero />
        <Showcase />
        <About />
        <Projects />
        <Strengths />
        <Contact />
      </main>
    </>
  );
}

function FloatingNav() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`floating-nav ${isScrolled ? 'floating-nav-scrolled' : ''}`}>
      <a className="brand" href="#top">ZQY</a>
      <div className="nav-links">
        <a href="#showcase">精选</a>
        <a href="#about">经历</a>
        <a href="#projects">项目</a>
        <a href="#strengths">优势</a>
        <a href="#contact">联系</a>
      </div>
      <a className="nav-cta" href="#contact">
        <Mail size={18} />
        联系我
      </a>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-bg" aria-hidden="true">
        <div className="mist mist-a" />
        <div className="mist mist-b" />
        <div className="mist mist-c" />
        <div className="bubble bubble-a" />
        <div className="bubble bubble-b" />
        <div className="bubble bubble-c" />
        <div className="ribbon" />
        <div className="paper-edge" />
        <div className="frame-outline frame-outline-a" />
        <div className="frame-outline frame-outline-b" />
      </div>

      <div className="hero-inner">
        <div className="hero-copy-column">
          <p className="eyebrow">Portfolio 2026</p>
          <div className="hero-mini-meta">
            <span>Moving Images</span>
            <span>AI Visual Craft</span>
            <span>3D Atmosphere</span>
          </div>
          <h1>
            张权耀
            <span>让影像、AI 与 3D 在同一个画面里工作。</span>
          </h1>
          <p className="hero-copy">
            {profile.title}。求职意向：视频后期实习生。以剪辑建立情绪，
            以 AI 提升视觉探索效率，以 3D 增强内容的空间感与未来感。
          </p>
          <div className="hero-actions">
            <a className="primary-btn" href="#projects">
              <Play size={18} fill="currentColor" />
              查看作品
            </a>
            <a className="ghost-btn" href="#showcase">
              进入第二页
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        <div className="hero-composition" aria-hidden="true">
          <div className="hero-label-card">
            <small>FLOATING</small>
            <span>折 枝</span>
          </div>
          <div className="hero-quote-card">
            <div className="quote-image" />
            <p>Three parts image, seven parts atmosphere.</p>
            <span>soft framing / visual rhythm / quiet tension</span>
          </div>
          <div className="hero-note-card">
            <div className="note-paper">
              <em>Visual letter</em>
              <strong>剪辑 / AI / 3D</strong>
              <span>把镜头、质感和情绪装进同一个画面。</span>
            </div>
          </div>
          <div className="hero-strip-card">
            <div className="strip-image strip-image-a" />
            <div className="strip-image strip-image-b" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Showcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeSlide = showcaseSlides[activeIndex];

  const previousSlide = () => {
    setActiveIndex((current) => (current - 1 + showcaseSlides.length) % showcaseSlides.length);
  };

  const nextSlide = () => {
    setActiveIndex((current) => (current + 1) % showcaseSlides.length);
  };

  return (
    <section className={`showcase ${activeSlide.theme}`} id="showcase">
      <div className="showcase-overlay" aria-hidden="true" />
      <div className="showcase-shell">
        <div className="showcase-copy">
          <p className="showcase-kicker">{activeSlide.eyebrow}</p>
          <h2>{activeSlide.title}</h2>
          <p className="showcase-lead">{activeSlide.lead}</p>
          <p className="showcase-body">{activeSlide.body}</p>
          <a className="showcase-link" href="#projects">
            <span>{activeSlide.cta}</span>
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="showcase-stage" aria-hidden="true">
          <div className="stage-count">{activeSlide.index}</div>
          <div className="stage-progress">
            <span style={{ width: `${((activeIndex + 1) / showcaseSlides.length) * 100}%` }} />
          </div>
          <div className="stage-total">0{showcaseSlides.length}</div>
          <div className="stage-object stage-object-main" />
          <div className="stage-object stage-object-secondary" />
          <div className="stage-object stage-object-tertiary" />
          <div className="stage-card">
            {activeSlide.detail.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="showcase-controls">
        <button className="showcase-arrow" type="button" onClick={previousSlide} aria-label="上一页">
          <ArrowLeft size={26} />
        </button>
        <div className="showcase-pagination">
          {showcaseSlides.map((slide, index) => (
            <button
              key={slide.title}
              className={`showcase-dot ${index === activeIndex ? 'showcase-dot-active' : ''}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`切换到 ${slide.title}`}
            />
          ))}
        </div>
        <button className="showcase-arrow" type="button" onClick={nextSlide} aria-label="下一页">
          <ArrowRight size={26} />
        </button>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about" id="about">
      <div className="section-head">
        <p className="eyebrow">Profile</p>
        <h2>个人经历</h2>
      </div>
      <div className="about-grid">
        <div className="portrait-panel">
          <div className="portrait">
            <div className="portrait-face" />
            <div className="portrait-glow" />
          </div>
          <div className="role-stack">
            {profile.roles.map((role) => (
              <span key={role}>{role}</span>
            ))}
          </div>
        </div>
        <div className="about-copy">
          <h3>{profile.name}</h3>
          <p>{profile.intro}</p>
          <div className="contact-row">
            <span><MapPin size={18} />{profile.location}</span>
            <span><Phone size={18} />{profile.phone}</span>
            <span><Mail size={18} />{profile.email}</span>
          </div>
          <div className="stats-grid">
            {profile.stats.map(([value, label]) => (
              <div className="stat" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section projects" id="projects">
      <div className="section-head wide">
        <div>
          <p className="eyebrow">Selected Works</p>
          <h2>精选项目</h2>
        </div>
        <p>先用大卡片搭好作品展示节奏，真实截图、视频封面和项目说明可以后续逐个替换。</p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => {
          const Icon = project.icon;
          return (
            <article className="project-card" key={project.title}>
              <div className={`project-visual visual-${index + 1}`}>
                <Icon size={48} />
                <div className="visual-frame" />
              </div>
              <div className="project-body">
                <span>{project.type}</span>
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <small>{project.meta}</small>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Strengths() {
  return (
    <section className="section strengths" id="strengths">
      <div className="section-head wide">
        <div>
          <p className="eyebrow">Capabilities</p>
          <h2>个人优势</h2>
        </div>
      </div>
      <div className="strength-grid">
        {strengths.map(([title, desc, Icon]) => (
          <article className="strength-card" key={title}>
            <div className="icon-box"><Icon size={24} /></div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-page" id="contact">
      <div className="contact-inner">
        <p className="eyebrow">Contact</p>
        <h2>准备好把下一段画面做得更漂亮。</h2>
        <p>
          欢迎把项目需求、参考风格或素材发给我。后续可在这里接入邮箱、微信二维码、
          B 站 / 站酷 / 小红书等作品链接。
        </p>
        <div className="contact-actions">
          <a className="primary-btn" href={`mailto:${profile.email}`}>
            <Mail size={18} />
            发送邮件
          </a>
          <a className="ghost-btn" href="#top">
            返回顶部
            <ArrowUpRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

createRoot(document.getElementById('root')).render(<App />);
