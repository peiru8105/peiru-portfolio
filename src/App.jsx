import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Database,
  Feather,
  HeartPulse,
  Mail,
  MapPin,
  Menu,
  NotebookTabs,
  Sparkles,
  User,
  Workflow,
  X,
} from 'lucide-react';

const navItems = [
  { id: 'intro', label: 'Intro', icon: Sparkles },
  { id: 'portfolio', label: 'Portfolio', icon: NotebookTabs },
  { id: 'skills', label: 'Skills', icon: Database },
  { id: 'about', label: 'About', icon: User },
  { id: 'contact', label: 'Contact', icon: Mail },
];

const projects = [
  {
    title: 'Healthcare Medication Analytics',
    subtitle: '大型醫療資料 ETL / SAS / SQL',
    category: 'Healthcare',
    icon: HeartPulse,
    summary:
      '處理多來源醫療資料，整理癲癇患者 B6 用藥紀錄，進行 cohort filtering、資料清理、去重邏輯與用藥頻率分析。',
    points: ['SAS / PROC SQL', 'ETL & data cleaning', 'Medication frequency analysis'],
  },
  {
    title: 'Healthcare Recommendation Platform',
    subtitle: 'Python 爬蟲 / Power BI / 分析平台雛形',
    category: 'Python',
    icon: BarChart3,
    summary:
      '使用 Python 爬取公開醫療評價資料，整理醫療院所、科別、行政區與推薦數，並進行視覺化與平台原型設計。',
    points: ['Web scraping', 'Feature preparation', 'Dashboard / prototype'],
  },
  {
    title: 'Bird Geospatial Data Mining',
    subtitle: 'Python 地理編碼 / R 視覺化',
    category: 'Python',
    icon: MapPin,
    summary:
      '處理鳥類觀察資料，透過 Python 進行地理編碼與欄位整理，再以 R 分析年度、月度、季度與鳥類科別趨勢。',
    points: ['Geocoding', 'Trend analysis', 'ggplot2 visualization'],
  },
  {
    title: 'Heart Disease Prediction',
    subtitle: 'Logistic Regression / ROC / AUC',
    category: 'Statistics',
    icon: HeartPulse,
    summary:
      '以 Kaggle 心臟病資料建立預測模型，進行單因素、多因素分析，並使用 ROC、AUC 與 bootstrap validation 評估模型。',
    points: ['Logistic regression', 'Model validation', 'ROC / AUC'],
  },
  {
    title: 'Categorical Data Analysis',
    subtitle: '卡方 / 勝算比 / CMH / Log-linear model',
    category: 'Statistics',
    icon: BarChart3,
    summary:
      '分析台灣學生國際進修意向，使用類別資料分析方法檢驗地區、學制、學派與進修區域之間的關聯。',
    points: ['Chi-square test', 'Odds ratio', 'Simpson paradox'],
  },
  {
    title: 'Workflow System Design',
    subtitle: 'Notion / SOP / Knowledge Management',
    category: 'System',
    icon: Workflow,
    summary:
      '使用 Notion 建立行政業務進度管理、常用聯絡人、SOP、任務看板與知識庫，降低資訊分散與交接成本。',
    points: ['Workflow design', 'SOP documentation', 'Task tracking'],
  },
];

const skillGroups = [
  {
    title: 'Data Tools',
    skills: ['SQL', 'SAS', 'Python', 'R', 'Excel', 'Power BI'],
  },
  {
    title: 'Analytics',
    skills: ['ETL', 'Data Cleaning', 'Regression', 'ROC / AUC', 'Visualization', 'Data Mining'],
  },
  {
    title: 'Systems Thinking',
    skills: ['Database Design', 'Workflow Design', 'SOP', 'Notion', 'Problem Decomposition'],
  },
];

const scrollTo = (id) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const Sidebar = ({ open, setOpen }) => (
  <>
    <button
      type="button"
      onClick={() => setOpen(true)}
      className="fixed left-4 top-4 z-50 rounded-full bg-white/80 p-3 text-stone-700 shadow-md backdrop-blur md:hidden"
      aria-label="Open menu"
    >
      <Menu size={20} />
    </button>

    <aside
      className={`fixed left-0 top-0 z-50 h-screen w-64 border-r border-stone-200/80 bg-[#fffaf5]/95 p-6 text-stone-700 shadow-xl backdrop-blur transition-transform duration-300 md:translate-x-0 ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        className="absolute right-4 top-4 rounded-full p-2 text-stone-500 hover:bg-stone-100 md:hidden"
        aria-label="Close menu"
      >
        <X size={18} />
      </button>

      <div className="mb-10 pt-2">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-100 text-rose-500 shadow-sm">
          <Feather size={24} />
        </div>
        <h1 className="text-xl font-semibold tracking-wide text-stone-800">Peiru Chen</h1>
        <p className="mt-1 text-xs uppercase tracking-[0.22em] text-rose-400">Data Analyst</p>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                scrollTo(item.id);
                setOpen(false);
              }}
              className="group flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm transition hover:bg-rose-50 hover:text-rose-500"
            >
              <Icon size={17} className="text-stone-400 transition group-hover:text-rose-400" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  </>
);

const ProjectCard = ({ project, index }) => {
  const Icon = project.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      className="group rounded-[2rem] border border-stone-100 bg-white p-6 shadow-[0_18px_50px_rgba(120,90,70,0.08)] transition hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(120,90,70,0.13)]"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-rose-50 to-amber-50 text-rose-400">
          <Icon size={22} />
        </div>
        <span className="rounded-full bg-stone-50 px-3 py-1 text-xs text-stone-400">{project.category}</span>
      </div>
      <h3 className="text-lg font-semibold text-stone-800">{project.title}</h3>
      <p className="mt-1 text-sm text-rose-400">{project.subtitle}</p>
      <p className="mt-4 min-h-[72px] text-sm leading-7 text-stone-500">{project.summary}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.points.map((point) => (
          <span key={point} className="rounded-full bg-[#fff7ed] px-3 py-1 text-xs text-stone-500">
            {point}
          </span>
        ))}
      </div>
    </motion.article>
  );
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('All');

  const filteredProjects = useMemo(() => {
    if (filter === 'All') return projects;
    return projects.filter((project) => project.category === filter);
  }, [filter]);

  const categories = ['All', 'Healthcare', 'Python', 'Statistics', 'System'];

  return (
    <div className="min-h-screen bg-[#fffaf5] text-stone-800 md:pl-64">
      <Sidebar open={menuOpen} setOpen={setMenuOpen} />

      <main>
        <section
          id="intro"
          className="relative flex min-h-screen scroll-mt-0 items-center overflow-hidden px-6 py-24 md:px-14 lg:px-20"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(251,207,232,0.72),transparent_28%),radial-gradient(circle_at_90%_10%,rgba(254,240,138,0.5),transparent_28%),radial-gradient(circle_at_70%_80%,rgba(186,230,253,0.45),transparent_30%)]" />
          <div className="absolute right-10 top-20 hidden h-40 w-40 rounded-full border border-rose-100 bg-white/30 blur-sm lg:block" />
          <motion.div
            className="relative z-10 max-w-4xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.35em] text-rose-400">
              Data Analytics Portfolio
            </p>
            <h2 className="text-5xl font-light leading-tight text-stone-800 md:text-7xl">
              Turning messy data into gentle, structured insights.
            </h2>
            <p className="mt-7 max-w-2xl text-lg leading-9 text-stone-500">
            Data Analyst with healthcare ETL, SQL analytics, and workflow system design experience.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => scrollTo('portfolio')}
                className="rounded-full bg-stone-800 px-7 py-3 text-sm text-white shadow-lg shadow-stone-300/40 transition hover:bg-stone-700"
              >
                View Projects
              </button>
              <button
                type="button"
                onClick={() => scrollTo('contact')}
                className="rounded-full border border-stone-200 bg-white/70 px-7 py-3 text-sm text-stone-600 backdrop-blur transition hover:bg-white"
              >
                Contact Me
              </button>
            </div>
          </motion.div>
        </section>

        <section id="portfolio" className="scroll-mt-0 px-6 py-24 md:px-14 lg:px-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 text-center">
              <p className="text-sm uppercase tracking-[0.3em] text-rose-300">Selected Work</p>
              <h2 className="mt-3 text-4xl font-light text-stone-800">Portfolio</h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-stone-500">
                A curated set of data analysis, healthcare analytics, geospatial mining, statistical modeling,
                and workflow system projects.
              </p>
            </div>

            <div className="mb-10 flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`rounded-full px-4 py-2 text-xs transition ${
                    filter === category
                      ? 'bg-rose-300 text-white shadow-md shadow-rose-100'
                      : 'bg-white text-stone-400 hover:bg-rose-50 hover:text-rose-400'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="scroll-mt-0 bg-white/70 px-6 py-24 md:px-14 lg:px-20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12">
              <p className="text-sm uppercase tracking-[0.3em] text-rose-300">Toolbox</p>
              <h2 className="mt-3 text-4xl font-light text-stone-800">Skills</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {skillGroups.map((group) => (
                <div key={group.title} className="rounded-[2rem] border border-stone-100 bg-[#fffaf5] p-7 shadow-sm">
                  <h3 className="mb-5 text-lg font-semibold text-stone-800">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span key={skill} className="rounded-full bg-white px-3 py-2 text-xs text-stone-500 shadow-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-0 px-6 py-24 md:px-14 lg:px-20">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-rose-300">About Me</p>
              <h2 className="mt-3 text-4xl font-light text-stone-800">A data analyst with systems thinking.</h2>
            </div>
            <div className="rounded-[2rem] bg-white p-8 leading-9 text-stone-500 shadow-[0_18px_50px_rgba(120,90,70,0.08)]">
              <p>
                My background combines statistics, healthcare data processing, database coursework, and workflow
                documentation. I enjoy breaking ambiguous questions into clear analytical steps: defining data,
                cleaning tables, checking logic, visualizing patterns, and turning findings into usable suggestions.
              </p>
              <p className="mt-5">
                I’m especially interested in data analyst, product analyst, and systems-oriented roles where data,
                process design, and communication meet.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-0 bg-stone-900 px-6 py-20 text-white md:px-14 lg:px-20">
          <div className="mx-auto max-w-6xl text-center">
            <p className="text-sm uppercase tracking-[0.3em] text-rose-200">Contact</p>
            <h2 className="mt-3 text-4xl font-light">Let’s connect.</h2>
            <p className="mt-5 text-stone-300">Open to data analyst, product analyst, and systems-oriented opportunities.</p>
            <a
              href="mailto:asd44392804@gmail.com"
              className="mt-8 inline-flex rounded-full bg-white px-7 py-3 text-sm text-stone-800 transition hover:bg-rose-50"
            >
              asd44392804@gmail.com
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
