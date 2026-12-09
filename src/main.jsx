import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Menu, X, Github, Linkedin,
  Mail, MapPin, ExternalLink, Layers3, Cloud, BrainCircuit, Code2,
  Workflow, ShieldCheck, Database, Terminal, ChevronRight
} from 'lucide-react'
import './styles.css'

const profile = {
  name: 'Sai Jahnavi Damacharla',
  headline: 'Building intelligent systems at the intersection of AI, data & software.',
  location: 'Columbus, Indiana, United States',
  email: 'damacharla.saijahnavi@gmail.com',
  linkedin: 'https://www.linkedin.com/in/saijahnavi-damacharla',
  github: 'https://github.com/SaiJahnaviD',
}

const experience = [
  {
    role: 'AWS AI Engineer',
    company: 'Samni Systems',
    date: 'Mar 2026 — Present',
    location: 'Columbus, Indiana, United States',
    summary: 'Leading an e-commerce website and internal operations portal as Product Owner and AI Engineer.',
    points: [
      'Architected AWS infrastructure across S3, CloudFront, Route 53, ACM, API Gateway, Lambda, VPC, Aurora PostgreSQL and DynamoDB, with separate development and production environments.',
      'Built data ingestion and transformation workflows using Glue, Kinesis, Lambda, Redshift, Athena and Step Functions; deployed XGBoost models for order completion-time prediction and artwork print-readiness validation.',
      'Developed document-based knowledge assistants, product Q&A experiences and AI-powered dashboard insights using Amazon Bedrock, RAG, embeddings and vector search.',
      'Led MVP delivery, role-based access design, user acceptance testing and two-week Agile sprints; implemented monitoring, alerts and least-privilege access practices.',
    ],
  },
  {
    role: 'Responsible AI — Teaching Assistant',
    company: 'Luddy School of Informatics, Computing, and Engineering',
    date: 'Aug 2025 — Dec 2025',
    location: 'Indianapolis, Indiana, United States',
    summary: 'Supported 36 undergraduate and graduate students in Responsible AI, AI/ML concepts, ethics and analytical decision-making.',
    points: [
      'Provided technical guidance and evaluated assignments and projects.',
      'Gave structured feedback on data quality, analytical methods, model evaluation and responsible AI practices.',
    ],
  },
  {
    role: 'AI Research Assistant',
    company: 'Indiana University Indianapolis',
    date: 'Aug 2024 — Dec 2025',
    location: 'Indianapolis, Indiana, United States',
    summary: 'Developed Python and SQL data-processing pipelines for research involving more than two million healthcare records.',
    points: [
      'Standardized data processing and preprocessing workflows, reducing manual effort by 60% through automation and reusable scripts.',
      'Collaborated on predictive analytics, machine learning, healthcare data applications and AI-driven research workflows.',
      'Contributed to a GCP diabetes risk-monitoring platform processing 1,440+ daily patient vital readings.',
    ],
  },
  {
    role: 'GIS Analyst',
    company: 'Christopher B. Burke Engineering, Ltd.',
    date: 'May 2025 — Aug 2025',
    location: 'Indianapolis, Indiana, United States',
    summary: 'Performed GIS-based spatial analysis for floodplain analysis, environmental planning and infrastructure projects.',
    points: [
      'Applied Python, GeoAI and deep-learning techniques for geospatial processing, feature extraction, spatial visualization and data-quality validation.',
    ],
  },
  {
    role: 'Machine Learning Engineer',
    company: 'Edunock',
    date: 'Apr 2022 — Aug 2024',
    location: 'Hyderabad, Telangana, India',
    summary: 'Analyzed product and learner behavior data for an education platform.',
    points: [
      'Analyzed data from 1,000+ learners and helped improve learner engagement by 45% through personalization insights.',
      'Collaborated with product, engineering and UI/UX teams on 10+ data-driven product features.',
    ],
  },
]

const projects = [
  { name: 'SamniAI Healthcare Platform', type: 'AI Healthcare · Product Case Study', desc: 'A healthcare product demo exploring AI-assisted clinical workflows, patient monitoring and risk-oriented insights.', tags: ['AI Healthcare', 'Clinical Workflows', 'Product'], link: 'https://samni-ai-healthcare-product-demo.lovable.app/case-study', featured: true },
  { name: 'RK Digital Printing — Product & Platform Delivery', type: 'Product Ownership · Full Stack · AWS', desc: 'Led MVP-1 delivery for an internal operations portal and rebuilt the public customer website. Owned backlog priorities, roadmap, release planning, UAT and production verification.', tags: ['React', 'AWS', 'Aurora PostgreSQL', 'Python Lambda', 'API Gateway', 'CDK'], link: 'https://rkdprint.com', featured: true },
  { name: 'Customer Segmentation and RFM Analysis', type: 'Data Science · Customer Analytics', desc: 'Built an analytics workflow over 50K+ transactions, applying RFM segmentation, K-means clustering, cohort analysis and market-basket analysis.', tags: ['Python', 'K-Means', 'RFM', 'Power BI'] },
  { name: 'Uplift Modeling for Marketing Optimization', type: 'Machine Learning · Causal Inference', desc: 'Designed an S-Learner uplift modeling framework with XGBoost to estimate individual treatment effects and support campaign allocation.', tags: ['XGBoost', 'Uplift Modeling', 'Causal Inference'] },
  { name: 'Real-Time Diabetes Risk Prediction', type: 'Healthcare AI · Google Cloud', desc: 'Designed a serverless prediction workflow using a TensorFlow model, Flask API, Cloud Functions, Pub/Sub, BigQuery and Cloud Storage.', tags: ['GCP', 'TensorFlow', 'Flask', 'Pub/Sub'] },
  { name: 'NYC Transportation & Road Safety Analysis', type: 'Data Analytics · Geospatial', desc: 'Analyzed 500K+ collision records to identify accident hotspots, high-risk corridors and temporal patterns; visualized findings in Power BI.', tags: ['Geospatial', 'Time Series', 'Power BI'] },
  { name: 'Bank Marketing Campaign Analysis', type: 'Predictive Analytics', desc: 'Compared classification models to estimate term-deposit subscription likelihood and derive campaign optimization insights.', tags: ['Logistic Regression', 'Decision Trees', 'K-NN'] },
  { name: 'Time Series Analysis & Demand Forecasting', type: 'Forecasting · Quantitative Analysis', desc: 'Applied ARIMA and SARIMA forecasting with seasonal decomposition and model tuning for demand and market time-series exploration.', tags: ['ARIMA', 'SARIMA', 'Forecasting'] },
  { name: 'Spotify Music Tracks & Trends', type: 'R · Exploratory Data Analysis', desc: 'Analyzed 125K+ tracks to explore popularity drivers, audio-feature relationships, artist collaborations and genre trends.', tags: ['R', 'tidyverse', 'ggplot2', 'Quarto'] },
  { name: 'Apartment Price Prediction', type: 'Machine Learning · Recommendation', desc: 'Built a Streamlit rental-property application with Random Forest price prediction and similarity-based recommendations.', tags: ['Python', 'Streamlit', 'Scikit-learn', 'PCA'] },
  { name: 'Digital Forensics & Cybersecurity Database', type: 'Database Design · Cybersecurity', desc: 'Designed a normalized relational database for incident investigations, evidence tracking, audit trails and analyst workflows.', tags: ['SQL', 'MS Access', 'Database Design'] },
  { name: 'Instagram-Like User Engagement Analysis', type: 'SQL · Product Analytics', desc: 'Used advanced SQL to analyze user activity, engagement patterns, hashtag performance and suspicious account behavior.', tags: ['MySQL', 'CTEs', 'SQL Analytics'] },
  { name: 'IMDb Data Analysis', type: 'Excel · Business Analytics', desc: 'Cleaned and analyzed 5K+ movie records using PivotTables, charts and profitability metrics to explore genre and director trends.', tags: ['Excel', 'PivotTables', 'Data Visualization'] },
  { name: 'Art Image Classification: Real or AI-Generated', type: 'Computer Vision · Deep Learning', desc: 'Trained CNN and transfer-learning models to distinguish real artwork from AI-generated images, comparing model performance.', tags: ['Python', 'TensorFlow', 'Keras', 'ResNet50'] },
  { name: 'Contextual Metaphor Detection', type: 'NLP · Transformers', desc: 'Built an NLP pipeline using BERT, RoBERTa and MelBERT-style contextual representations for metaphor detection.', tags: ['Python', 'BERT', 'RoBERTa', 'NLP'] },
  { name: 'Image Captioning & Text-to-Image Generation', type: 'Computer Vision · Generative AI', desc: 'Explored image captioning with a ResNet encoder and Transformer decoder, alongside a Stable Diffusion text-to-image pipeline.', tags: ['PyTorch', 'Transformers', 'Stable Diffusion', 'CLIP'] },
  { name: 'Generative AI Chatbot with Real-Time Analytics', type: 'Generative AI · MLOps', desc: 'Built a Streamlit chatbot with local LLM inference, structured logging, latency tracking, Docker packaging and SQL-based usage analytics.', tags: ['Python', 'Ollama', 'Qwen2.5-Coder', 'Docker', 'SQL'] },
]

const certifications = [
  { name: 'AWS Certified Machine Learning Engineer — Associate', issuer: 'Amazon Web Services', year: '2026', mark: 'AWS' },
  { name: 'Google Cloud Certified Associate Cloud Engineer', issuer: 'Google Cloud', year: '2023', mark: 'GCP' },
  { name: 'Fundamentals of Databricks Platform', issuer: 'Databricks Academy', year: '2026', mark: 'DB' },
  { name: 'Big Data Analytics with Hadoop and Apache Spark', issuer: 'LinkedIn Learning Community', year: '2026', mark: 'BD' },
  { name: 'Text to SQL: Amazon Redshift Serverless for Generative SQL in Amazon Q', issuer: 'LinkedIn Learning Community', year: '2026', mark: 'SQL' },
  { name: 'Advanced Software Engineering', issuer: 'JPMorgan Chase — Forage', year: '2025', mark: 'JPMC' },
  { name: 'AI Foundation and Full-Stack Certified', issuer: 'Wipro Career Essentials', year: '2024', mark: 'AI' },
  { name: 'MTA: Introduction to Programming Using Python', issuer: 'Microsoft', year: '2022', mark: 'MS' },
]

const skills = [
  ['AI & Machine Learning', 'Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'XGBoost', 'Deep Learning', 'NLP', 'Computer Vision'],
  ['Generative AI', 'Amazon Bedrock', 'RAG', 'Embeddings', 'Vector Search', 'Amazon Q', 'Ollama', 'LLM Applications'],
  ['Cloud & Data Engineering', 'AWS', 'Google Cloud', 'SageMaker', 'Lambda', 'Glue', 'Kinesis', 'Redshift', 'BigQuery', 'Athena'],
  ['Data & Analytics', 'SQL', 'Pandas', 'NumPy', 'Power BI', 'R', 'Statistical Analysis', 'Exploratory Data Analysis'],
  ['Software & Delivery', 'React', 'Vite', 'Flask', 'Streamlit', 'Docker', 'GitHub Actions', 'AWS CDK', 'API Design', 'Agile / UAT'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const filters = ['All', 'AI / ML', 'Data', 'Software']
  const filteredProjects = projects.filter(p => {
    if (activeFilter === 'All') return true
    if (activeFilter === 'AI / ML') return /AI|Machine Learning|Healthcare|NLP|Computer Vision|Generative/i.test(p.type + p.name)
    if (activeFilter === 'Data') return /Data|Analytics|Forecasting|SQL|R ·|Excel/i.test(p.type)
    return /Software|Full Stack|Product Ownership|MLOps/i.test(p.type)
  })
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="nav-wrap">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">SJ</span><span>SAI JAHNAVI<span className="brand-muted"> / PORTFOLIO</span></span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {['About', 'Experience', 'Expertise', 'Work', 'Certifications', 'Contact'].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href={`mailto:${profile.email}`}>Let’s connect <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> AI / DATA / SOFTWARE ENGINEERING</div>
            <h1>Turning complex<br/><em>problems</em> into<br/>intelligent systems<span className="period">.</span></h1>
            <p className="hero-lede">I’m <strong>Sai Jahnavi Damacharla</strong> — an AI and data professional building practical machine learning solutions, cloud-native platforms and data-driven products.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">Explore selected work <ArrowUpRight size={17}/></a>
              <a className="text-link" href={`mailto:${profile.email}`}>Get in touch <ArrowRight size={16}/></a>
            </div>
            <div className="hero-meta"><span><MapPin size={14}/>{profile.location}</span><span className="availability"><span className="status-dot"/> Open to meaningful conversations</span></div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-a"/><div className="orbit orbit-b"/><div className="orbit orbit-c"/>
            <div className="core-card">
              <div className="core-top"><span className="mono">SYSTEMS / 001</span><span className="core-live">● LIVE THINKING</span></div>
              <div className="core-symbol"><BrainCircuit size={68} strokeWidth={1}/></div>
              <div className="core-title">Human insight.<br/><span>Machine intelligence.</span></div>
              <div className="core-tags"><span>AI / ML</span><span>CLOUD</span><span>PRODUCT</span></div>
              <div className="core-bottom"><span>BUILD · MEASURE · LEARN</span><span>IN / US</span></div>
            </div>
            <div className="float-chip chip-top"><Cloud size={16}/> AWS + GCP</div>
            <div className="float-chip chip-bottom"><Workflow size={16}/> End-to-end delivery</div>
            <div className="visual-index mono">FIG 01 — ENGINEERING MINDSET</div>
          </div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={16}/></a>
        </section>

        <section className="intro-strip">
          <span>01 / THE THROUGHLINE</span><p>From research notebooks to production systems — connecting <b>data, engineering and product thinking</b> to solve meaningful problems.</p>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading"><div><span className="eyebrow">01 — PROFILE</span><h2>Curious by nature.<br/><em>Systems-minded</em> by design.</h2></div><p className="section-intro">A multidisciplinary background spanning applied data science, machine learning, cloud engineering and product delivery.</p></div>
          <div className="about-grid">
            <div className="about-main"><p>I enjoy taking ideas from exploration to implementation: understanding a problem, shaping a solution, building the technical pieces and validating that the result works for the people using it.</p><p>My work has included healthcare analytics, predictive modeling, geospatial analysis, generative AI and cloud-hosted business platforms. I’m especially interested in the space where rigorous data work meets reliable software.</p><div className="education-block"><span className="mini-label">EDUCATION</span><div className="edu-item"><div><b>M.S. in Applied Data Science</b><span>Indiana University Indianapolis</span></div><time>2024 — 2025</time></div><div className="edu-item"><div><b>B.Tech in Computer Science & Engineering</b><span>Bapatla Engineering College</span></div><time>2020 — 2024</time></div></div></div>
            <div className="about-aside"><div className="stat-card"><span className="stat-number">2M+</span><span>healthcare records handled in research data workflows</span></div><div className="stat-card"><span className="stat-number">50K+</span><span>transaction records analyzed for customer segmentation</span></div><div className="stat-card"><span className="stat-number">36</span><span>students supported in Responsible AI coursework</span></div><div className="aside-note"><Layers3 size={18}/><span>Research mindset<br/>with a product delivery lens.</span></div></div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="section-heading"><div><span className="eyebrow">02 — EXPERIENCE</span><h2>Work that moves<br/><em>ideas forward.</em></h2></div><p className="section-intro">Selected professional experience across AI engineering, research, teaching and applied analytics.</p></div>
          <div className="timeline">{experience.map((job, i) => <article className="timeline-item" key={job.company}><div className="timeline-marker">{String(i+1).padStart(2,'0')}</div><div className="timeline-content"><div className="job-top"><div><h3>{job.role}</h3><div className="company">{job.company}</div></div><time>{job.date}</time></div><div className="job-location"><MapPin size={13}/>{job.location}</div><p>{job.summary}</p><ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul></div></article>)}</div>
        </section>

        <section className="section rkdp-section">
          <div className="case-kicker"><span className="eyebrow">FEATURED CASE STUDY / SAMNI SYSTEMS</span><span className="case-number">CASE 001</span></div>
          <div className="case-layout"><div><h2>From product vision<br/>to <em>production platforms.</em></h2><p className="case-lede">RK Digital Printing — Product Owner & AI Engineer</p><p className="case-body">Led delivery of an internal operations portal and a rebuilt customer-facing website, connecting product planning, frontend implementation, AWS infrastructure and release verification.</p><a className="text-link" href="https://rkdprint.com" target="_blank" rel="noreferrer">Visit customer website <ExternalLink size={15}/></a></div>
            <div className="case-panel"><div className="panel-header"><span>DELIVERY SNAPSHOT</span><span className="panel-indicator">MVP-1 / DELIVERED</span></div><div className="case-metric"><b>01</b><span>Internal operations portal<br/><small>Orders · Customers · Dashboard</small></span></div><div className="case-metric"><b>02</b><span>Customer website rebuild<br/><small>React + Vite · B2B enquiry · Catalog</small></span></div><div className="case-metric"><b>03</b><span>Cloud delivery foundation<br/><small>AWS · CDK · GitHub Actions</small></span></div><div className="stack-line"><span>STACK</span> React / Python Lambda / API Gateway / Aurora PostgreSQL / S3 / CloudFront / Route 53</div></div>
          </div>
          <div className="case-details">
            <div><span className="mini-label">PRODUCT & DELIVERY</span><p>Owned backlog prioritization, roadmap phases, release planning and two-week sprint delivery. Prepared weekly customer and internal status reporting, including AWS service costs.</p></div>
            <div><span className="mini-label">FRONTEND & EXPERIENCE</span><p>Developed the React portal frontend, adapted screens to backend APIs, defined role-based portal scope and delivered responsive layouts. Rebuilt the public website with a B2B enquiry flow and WhatsApp contact action.</p></div>
            <div><span className="mini-label">CLOUD & OPERATIONS</span><p>Set up separate AWS development and production accounts, IAM Identity Center, hosting and domain infrastructure. Worked with CDK and GitHub Actions for controlled releases.</p></div>
            <div><span className="mini-label">QUALITY & ROADMAP</span><p>Created UAT use cases for branch managers and performed integration, end-to-end, acceptance and post-deployment smoke/regression checks. MVP-2 e-commerce capabilities are in planning.</p></div>
          </div>
          <div className="workflow-row"><span>BRANCH & RELEASE MODEL</span><code>feature/*</code><ArrowRight size={14}/><code>develop · auto deploy to dev</code><ArrowRight size={14}/><code>main · production on demand</code></div>
          <p className="case-footnote">AI assistant work: prototyped with LangChain and Amazon Bedrock; the prototype was later removed from the portal UI.</p>
        </section>

        <section className="section expertise-section" id="expertise">
          <div className="section-heading"><div><span className="eyebrow">03 — TECHNICAL EXPERTISE</span><h2>The tools behind<br/><em>the thinking.</em></h2></div><p className="section-intro">A practical toolkit for exploring data, developing intelligent applications and delivering cloud-based systems.</p></div>
          <div className="skills-grid">{skills.map((group, i) => <div className="skill-card" key={group[0]}><div className="skill-icon">{[<BrainCircuit/>,<Workflow/>,<Cloud/>,<Database/>,<Code2/>][i]}</div><h3>{group[0]}</h3><div className="tag-list">{group.slice(1).map(tag => <span key={tag}>{tag}</span>)}</div></div>)}</div>
        </section>

        <section className="section work-section" id="work">
          <div className="section-heading"><div><span className="eyebrow">04 — SELECTED WORK</span><h2>Projects with a<br/><em>point of view.</em></h2></div><p className="section-intro">A selection of applied work across machine learning, analytics, healthcare, generative AI and software delivery.</p></div>
          <div className="filter-row">{filters.map(f => <button key={f} className={activeFilter===f?'filter active':'filter'} onClick={()=>setActiveFilter(f)}>{f}</button>)}<span className="project-count">{filteredProjects.length} PROJECTS</span></div>
          <div className="projects-grid">{filteredProjects.map((p, i) => <article className={p.featured?'project-card featured-project':'project-card'} key={p.name}><div className="project-card-top"><span className="project-index">{String(i+1).padStart(2,'0')} / PROJECT</span>{p.link ? <a href={p.link} target="_blank" rel="noreferrer" aria-label={`Open ${p.name}`}><ArrowUpRight size={18}/></a> : <span className="project-glyph"><Layers3 size={17}/></span>}</div><div className="project-type">{p.type}</div><h3>{p.name}</h3><p>{p.desc}</p><div className="tag-list">{p.tags.map(t=><span key={t}>{t}</span>)}</div>{p.link && <a className="project-open" href={p.link} target="_blank" rel="noreferrer">Explore project <ArrowUpRight size={14}/></a>}</article>)}</div>
        </section>

        <section className="section certification-section" id="certifications">
          <div className="section-heading"><div><span className="eyebrow">05 — CERTIFICATIONS</span><h2>Validated learning.<br/><em>Applied practice.</em></h2></div><p className="section-intro">Selected credentials and professional learning across cloud, AI, data and software engineering.</p></div>
          <div className="cert-grid">{certifications.map(c=><div className="cert-card" key={c.name}><div className="cert-mark">{c.mark}</div><div><h3>{c.name}</h3><p>{c.issuer}</p></div><time>{c.year}</time></div>)}</div>
          <p className="cert-note">Credential verification links can be added when the certificate URLs are provided.</p>
        </section>

        <section className="section contact-section" id="contact">
          <div className="contact-card"><div className="eyebrow">06 — CONTACT</div><h2>Have a thoughtful<br/><em>problem to solve?</em></h2><p>Interested in AI, data science, cloud engineering or building useful software? I’d be glad to connect.</p><a className="button button-primary" href={`mailto:${profile.email}`}>Start a conversation <ArrowUpRight size={17}/></a><div className="contact-links"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a><a href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a><a href={`mailto:${profile.email}`}><Mail size={16}/> Email</a></div></div>
        </section>
      </main>
      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">SJ</span><span>SAI JAHNAVI<span className="brand-muted"> / PORTFOLIO</span></span></a><span>Designed to connect ideas, data and engineering.</span><a href="#home">BACK TO TOP ↑</a><span>© {new Date().getFullYear()} Sai Jahnavi Damacharla</span></footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
