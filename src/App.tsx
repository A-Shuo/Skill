/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Users, Settings, ClipboardCheck, Info, Plus, MessageSquare, Briefcase, Heart, Activity, BookOpen, Utensils, ChevronRight, ExternalLink, Mic, Send, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types ---
type Page = 'square' | 'community' | 'management' | 'evaluation' | 'about';

interface Skill {
  id: string;
  name: string;
  description: string;
  source: string;
  category: string;
}

interface Post {
  id: string;
  title: string;
  author: string;
  replies: number;
  time: string;
}

interface Recruitment {
  id: string;
  title: string;
  budget: string;
  status: 'open' | 'closed';
}

// --- Mock Data ---
const MOCK_SKILLS: Skill[] = [
  { id: '1', name: '智能症状初筛', description: '基于AI的健康症状初步评估工具。', source: 'OpenClaw Health', category: '症状检查' },
  { id: '2', name: '中医体质辨识', description: '根据中医理论识别个人体质并提供建议。', source: 'TCM Expert', category: '中医指南' },
  { id: '3', name: '每日营养助手', description: '分析饮食习惯，提供个性化营养建议。', source: 'NutriGuide', category: '健康饮食' },
  { id: '4', name: '心理健康咨询', description: '提供情绪调节和心理健康支持。', source: 'MindCare', category: '健康问答' },
];

const MOCK_POSTS: Post[] = [
  { id: '1', title: '如何提高健康Skills的准确性？', author: 'Dr. Zhang', replies: 15, time: '2小时前' },
  { id: '2', title: 'OpenClaw新版本特性讨论', author: 'DevGuru', replies: 8, time: '5小时前' },
];

const MOCK_RECRUITMENTS: Recruitment[] = [
  { id: '1', title: '招募中医舌诊Skill开发者', budget: '¥5000-10000', status: 'open' },
  { id: '2', title: '寻找运动康复Skill合作伙伴', budget: '面议', status: 'open' },
];

// --- Components ---

const Navbar = ({ currentPage, setCurrentPage }: { currentPage: Page, setCurrentPage: (p: Page) => void }) => {
  const navItems: { id: Page; label: string; icon: React.ReactNode }[] = [
    { id: 'square', label: '技能广场', icon: <Activity className="w-4 h-4" /> },
    { id: 'community', label: '社区', icon: <Users className="w-4 h-4" /> },
    { id: 'management', label: 'Skills管理', icon: <Settings className="w-4 h-4" /> },
    { id: 'evaluation', label: '评估体系', icon: <ClipboardCheck className="w-4 h-4" /> },
    { id: 'about', label: '关于我们', icon: <Info className="w-4 h-4" /> },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('square')}>
            <div className="bg-emerald-600 p-1.5 rounded-lg">
              <Heart className="w-6 h-6 text-white" fill="currentColor" />
            </div>
            <span className="text-xl font-bold tracking-tight text-zinc-900">专业的健康Skills</span>
          </div>
          <div className="hidden md:flex space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                  currentPage === item.id
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900"
                )}
              >
                {item.icon}
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

const SkillSquare = () => {
  const [search, setSearch] = useState('');
  const filteredSkills = MOCK_SKILLS.filter(s => 
    s.name.includes(search) || s.description.includes(search)
  );

  return (
    <div className="space-y-8">
      <section className="text-center py-12 space-y-4">
        <h1 className="text-4xl font-extrabold text-zinc-900 tracking-tight sm:text-5xl">
          发现最专业的健康技能
        </h1>
        <p className="text-lg text-zinc-600 max-w-2xl mx-auto">
          创建skills，服务4000万健康虾用户
        </p>
        <div className="max-w-xl mx-auto relative mt-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 w-5 h-5" />
          <input
            type="text"
            placeholder="搜索健康技能..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-zinc-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
          />
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSkills.map((skill) => (
          <motion.div
            layout
            key={skill.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="group bg-white p-6 rounded-2xl border border-zinc-200 hover:border-emerald-500/50 hover:shadow-xl hover:shadow-emerald-500/5 transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full">
                {skill.category}
              </span>
              <ExternalLink className="w-4 h-4 text-zinc-400 group-hover:text-emerald-500 transition-colors" />
            </div>
            <h3 className="text-xl font-bold text-zinc-900 mb-2">{skill.name}</h3>
            <p className="text-zinc-600 text-sm mb-6 line-clamp-2">{skill.description}</p>
            <div className="flex items-center gap-2 pt-4 border-t border-zinc-100">
              <div className="w-6 h-6 rounded-full bg-zinc-200 flex items-center justify-center text-[10px] font-bold text-zinc-500">
                {skill.source[0]}
              </div>
              <span className="text-xs text-zinc-500">来源: {skill.source}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const Community = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-emerald-600" />
            社区帖子
          </h2>
          <button className="text-sm text-emerald-600 font-medium hover:underline">查看全部</button>
        </div>
        <div className="space-y-4">
          {MOCK_POSTS.map(post => (
            <div key={post.id} className="bg-white p-5 rounded-xl border border-zinc-200 hover:bg-zinc-50 transition-colors cursor-pointer">
              <h3 className="font-semibold text-zinc-900 mb-2">{post.title}</h3>
              <div className="flex items-center gap-4 text-xs text-zinc-500">
                <span>作者: {post.author}</span>
                <span>{post.replies} 回复</span>
                <span>{post.time}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold text-zinc-900 flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-emerald-600" />
            技能招募
          </h2>
        </div>
        <div className="space-y-4">
          {MOCK_RECRUITMENTS.map(rec => (
            <div key={rec.id} className="bg-emerald-900 text-white p-5 rounded-xl space-y-3">
              <h3 className="font-bold">{rec.title}</h3>
              <div className="flex justify-between items-center">
                <span className="text-emerald-300 text-sm">{rec.budget}</span>
                <span className="px-2 py-0.5 bg-emerald-500/20 border border-emerald-500/30 rounded text-[10px] uppercase tracking-wider">
                  招募中
                </span>
              </div>
              <button className="w-full py-2 bg-white text-emerald-900 rounded-lg text-sm font-bold hover:bg-emerald-50 transition-colors">
                立即投递
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const SkillsManagement = () => {
  return (
    <div className="space-y-12">
      {/* AI Creation Section */}
      <section className="relative py-16 px-4 rounded-[40px] overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-blue-50 border border-emerald-100/50">
        <div className="absolute inset-0 opacity-40 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #10b981 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        
        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
          <div className="space-y-2">
            <h2 className="text-5xl font-black text-zinc-900 tracking-tight">一句话 创建skill</h2>
            <p className="text-zinc-500 text-lg">让 AI 帮你快速构建专业的健康技能</p>
          </div>

          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-emerald-400 to-blue-400 rounded-[32px] blur opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-white rounded-[28px] shadow-2xl shadow-emerald-900/5 border border-zinc-100 p-2 flex flex-col">
              <div className="flex items-center px-6 pt-4 pb-2 border-b border-zinc-50">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                  <Sparkles className="w-3 h-3" />
                  AI 智能助手
                </div>
              </div>
              <textarea 
                placeholder="说说你的想法，例如：我想创建一个针对老年人的每日饮食建议技能..."
                className="w-full px-6 py-6 text-lg text-zinc-800 placeholder-zinc-400 bg-transparent border-none focus:ring-0 resize-none min-h-[120px] outline-none"
              />
              <div className="flex items-center justify-between px-4 pb-4">
                <div className="flex items-center gap-2">
                  <button className="p-3 text-zinc-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-2xl transition-all">
                    <Mic className="w-5 h-5" />
                  </button>
                  <div className="h-6 w-px bg-zinc-100 mx-1"></div>
                  <button className="px-4 py-2 text-sm font-bold text-zinc-500 hover:text-zinc-900 transition-colors">
                    深度开发
                  </button>
                </div>
                <button className="bg-emerald-600 text-white p-4 rounded-2xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20">
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {[
              { label: '健康问答', icon: MessageSquare },
              { label: '症状检查', icon: Activity },
              { label: '中医指南', icon: BookOpen },
              { label: '健康饮食计划', icon: Utensils }
            ].map((item, i) => (
              <button key={i} className="flex items-center gap-2 px-6 py-3 bg-white/80 backdrop-blur-sm border border-zinc-100 rounded-full text-sm font-bold text-zinc-600 hover:border-emerald-200 hover:text-emerald-700 hover:shadow-md transition-all">
                <item.icon className="w-4 h-4 text-emerald-500" />
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-zinc-900">Skills 列表</h2>
          <p className="text-zinc-500 mt-1">管理您已发布的技能。</p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20">
          <Plus className="w-5 h-5" />
          创建新 Skill
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-zinc-200 overflow-hidden">
        <div className="grid grid-cols-4 p-4 border-b border-zinc-100 bg-zinc-50 text-xs font-bold text-zinc-500 uppercase tracking-wider">
          <div className="col-span-2">技能名称</div>
          <div>状态</div>
          <div className="text-right">操作</div>
        </div>
        <div className="divide-y divide-zinc-100">
          {MOCK_SKILLS.slice(0, 2).map(skill => (
            <div key={skill.id} className="grid grid-cols-4 p-4 items-center hover:bg-zinc-50 transition-colors">
              <div className="col-span-2 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                  {skill.name[0]}
                </div>
                <div>
                  <div className="font-bold text-zinc-900">{skill.name}</div>
                  <div className="text-xs text-zinc-500">{skill.category}</div>
                </div>
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  已发布
                </span>
              </div>
              <div className="text-right">
                <button className="text-zinc-400 hover:text-zinc-900 p-2">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const EvaluationSystem = () => {
  const systems = [
    { title: '健康问答', icon: <MessageSquare className="w-6 h-6" />, desc: '评估AI回答的专业性、准确性及伦理合规。' },
    { title: '症状检查', icon: <Activity className="w-6 h-6" />, desc: '针对症状初筛的逻辑严密性与风险提示能力评估。' },
    { title: '中医指南', icon: <BookOpen className="w-6 h-6" />, desc: '基于经典中医典籍的数字化适配与准确性校验。' },
    { title: '健康饮食', icon: <Utensils className="w-6 h-6" />, desc: '营养建议的科学性与个性化适配程度评估。' },
  ];

  return (
    <div className="space-y-12">
      <div className="max-w-3xl">
        <h2 className="text-3xl font-bold text-zinc-900">评估体系标准</h2>
        <p className="text-lg text-zinc-600 mt-4">
          我们为不同类型的健康技能制定了严格的评估标准，确保每一个上架的 Skill 都能提供专业、可靠的服务。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {systems.map((sys, idx) => (
          <div key={idx} className="flex gap-6 p-8 bg-white rounded-3xl border border-zinc-200 hover:border-emerald-200 transition-all group">
            <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
              {sys.icon}
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-zinc-900">{sys.title}</h3>
              <p className="text-zinc-600 leading-relaxed">{sys.desc}</p>
              <button className="flex items-center gap-1 text-emerald-600 font-semibold text-sm pt-2">
                了解详细标准 <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AboutUs = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-16 py-8">
      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-zinc-900 border-l-4 border-emerald-600 pl-4">平台介绍</h2>
        <p className="text-lg text-zinc-600 leading-relaxed">
          “专业的健康Skills”是专为 OpenClaw 打造的专业健康技能分发与管理平台。我们致力于通过 AI 技术连接专业医疗知识与大众健康需求，为 4000 万健康虾用户提供精准、可靠、有温度的健康服务。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="p-6 bg-white rounded-2xl border border-zinc-100 shadow-sm">
            <h4 className="font-bold text-zinc-900 mb-2">平台使命</h4>
            <p className="text-zinc-500 text-sm">让每一位用户都能便捷地获取到经过专业验证的健康建议与管理工具。</p>
          </div>
          <div className="p-6 bg-white rounded-2xl border border-zinc-100 shadow-sm">
            <h4 className="font-bold text-zinc-900 mb-2">核心价值</h4>
            <p className="text-zinc-500 text-sm">专业性、安全性、易用性。我们坚持以医学逻辑为核心，构建可信赖的健康生态。</p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-zinc-900 border-l-4 border-emerald-600 pl-4">专家审核能力</h2>
        <p className="text-lg text-zinc-600 leading-relaxed">
          专业的健康Skills 平台汇聚了来自三甲医院、中医药大学及营养科学研究机构的 50+ 位资深专家。每一项技能在发布前都必须经过：
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {['医学逻辑校验', '伦理安全合规', '临床数据对比'].map((item, i) => (
            <div key={i} className="bg-zinc-50 p-4 rounded-xl text-center font-bold text-zinc-700 border border-zinc-100">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="text-3xl font-bold text-zinc-900 border-l-4 border-emerald-600 pl-4">厂商合作机制</h2>
        <div className="bg-emerald-900 rounded-3xl p-10 text-white relative overflow-hidden">
          <div className="relative z-10 space-y-6">
            <h3 className="text-2xl font-bold">赋能健康产业数字化</h3>
            <p className="text-emerald-100 text-lg">
              我们为医疗器械厂商、健康管理机构提供一站式的 OpenClaw Skills 接入方案，包含 API 托管、模型微调及合规化指导。
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-3 bg-white text-emerald-900 rounded-xl font-bold hover:bg-emerald-50 transition-colors">
                联系合作
              </button>
              <button className="px-8 py-3 bg-emerald-800 text-white rounded-xl font-bold border border-emerald-700 hover:bg-emerald-700 transition-colors">
                下载合作手册
              </button>
            </div>
          </div>
          <Activity className="absolute -right-10 -bottom-10 w-64 h-64 text-emerald-800/30 rotate-12" />
        </div>
      </section>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('square');

  const renderPage = () => {
    switch (currentPage) {
      case 'square': return <SkillSquare />;
      case 'community': return <Community />;
      case 'management': return <SkillsManagement />;
      case 'evaluation': return <EvaluationSystem />;
      case 'about': return <AboutUs />;
      default: return <SkillSquare />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] text-zinc-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="bg-white border-t border-zinc-200 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="bg-zinc-900 p-1 rounded">
                <Heart className="w-4 h-4 text-white" fill="currentColor" />
              </div>
              <span className="font-bold text-zinc-900">专业的健康Skills</span>
            </div>
            <div className="flex gap-8 text-sm text-zinc-500">
              <a href="#" className="hover:text-emerald-600 transition-colors">隐私政策</a>
              <a href="#" className="hover:text-emerald-600 transition-colors">服务条款</a>
              <a href="#" className="hover:text-emerald-600 transition-colors">开发者中心</a>
            </div>
            <div className="text-sm text-zinc-400">
              © 2026 专业的健康Skills. Powered by OpenClaw.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
