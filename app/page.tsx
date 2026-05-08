'use client';

import React, { useState } from 'react';
import { Menu, Code, ArrowRight, Mail, Phone, MapPin, Send, Loader2, X } from 'lucide-react';

export default function Home() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<null | 'success' | 'error'>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      // 呼叫後端 API
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // 將表單的 name, email, message 轉成 JSON 傳給後端
        body: JSON.stringify(formData), 
      });

      // 如果後端回傳的狀態碼不是 2xx (例如 500)，代表出錯了
      if (!response.ok) {
        throw new Error('資料庫儲存失敗');
      }
      
      // 成功了！
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' }); // 清空表單
      
      // 5秒後隱藏成功訊息
      setTimeout(() => setSubmitStatus(null), 5000);
      
    } catch (error) {
      console.error("Error submitting form: ", error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-gray-50 text-gray-800 min-h-screen font-sans flex flex-col selection:bg-primary selection:text-white">
      {/* Header */}
      <header className="fixed w-full bg-white/80 backdrop-blur-md z-50 shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center">
              <span className="text-xl font-bold tracking-tight text-primary cursor-pointer" onClick={() => window.scrollTo(0,0)}>Portfolio.</span>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('about')} className="text-gray-600 hover:text-primary font-medium transition-colors">關於我</button>
              <button onClick={() => scrollToSection('projects')} className="text-gray-600 hover:text-primary font-medium transition-colors">專案</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-600 hover:text-primary font-medium transition-colors">聯絡方式</button>
            </nav>
            
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-600 hover:text-gray-900 focus:outline-none"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-gray-200 absolute w-full">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <button onClick={() => scrollToSection('about')} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50">關於我</button>
              <button onClick={() => scrollToSection('projects')} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50">專案</button>
              <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50">聯絡方式</button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow pt-16">
        {/* Hero / About Section */}
        <section id="about" className="min-h-[80vh] flex items-center bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 -left-24 w-72 h-72 bg-secondary/20 rounded-full blur-3xl"></div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="flex flex-col md:flex-row items-center justify-between gap-12">
              <div className="w-full md:w-1/2 text-center md:text-left">
                <h2 className="text-sm font-semibold tracking-wide text-primary uppercase mb-3">Hello, World!</h2>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                  我是 <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">趙誼臻</span>
                </h1>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto md:mx-0">
                  我是一名充滿學習熱情的網頁開發者，專注於打造直觀、美觀且具備良好使用者體驗的數位產品。喜歡探索新技術，並將創意轉化為現實。
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                  <button onClick={() => scrollToSection('projects')} className="inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary hover:bg-primary-dark shadow-md transition-all">
                    觀看作品
                  </button>
                  <button onClick={() => scrollToSection('contact')} className="inline-flex justify-center items-center px-6 py-3 border border-gray-300 text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 shadow-sm transition-all">
                    聯絡我
                  </button>
                </div>
              </div>
              <div className="w-full md:w-5/12">
                <div className="relative">
                  <img src="https://placehold.co/600x600/85898A/FFFFFF?text=Photo" alt="Profile" className="rounded-2xl shadow-2xl mx-auto w-64 h-64 md:w-80 md:h-80 object-cover border-4 border-white" />
                  <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-center gap-3">
                    <div className="bg-gray-100 text-primary p-2 rounded-lg">
                      <Code size={20} />
                    </div>
                    <span className="font-medium text-sm">Frontend Dev</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">精選專案</h2>
              <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6"></div>
              <p className="text-gray-600 max-w-2xl mx-auto">這裡展示了我近期參與的一些專案作品，涵蓋了前端開發、UI/UX 設計等領域。</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Project 1 */}
              <div className="bg-gray-50 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col">
                <div className="relative overflow-hidden h-48">
                  <img src="https://placehold.co/800x600/85898A/FFFFFF?text=Project+1" alt="Project 1" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-200 text-slate-700">Next.js</span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-stone-200 text-stone-700">Tailwind</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">電子商務平台重構</h3>
                  <p className="text-gray-600 mb-4 text-sm flex-grow">
                    重新設計並開發了電子商務網站的前端介面，提升了網頁載入速度並優化了行動裝置的使用體驗，使轉換率提升了 15%。
                  </p>
                  <button className="inline-flex items-center text-primary font-medium hover:underline text-sm self-start">
                    查看詳情 <ArrowRight size={16} className="ml-1" />
                  </button>
                </div>
              </div>

              {/* Project 2 */}
              <div className="bg-gray-50 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col">
                <div className="relative overflow-hidden h-48">
                  <img src="https://placehold.co/800x600/989C9D/FFFFFF?text=Project+2" alt="Project 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-zinc-200 text-zinc-700">React</span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-200 text-gray-700">AWS</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">任務管理 Dashboard</h3>
                  <p className="text-gray-600 mb-4 text-sm flex-grow">
                    開發了一套供團隊內部使用的任務追蹤系統，具備即時更新、拖曳排序與資料視覺化圖表功能，大幅提升團隊協作效率。
                  </p>
                  <button className="inline-flex items-center text-primary font-medium hover:underline text-sm self-start">
                    查看詳情 <ArrowRight size={16} className="ml-1" />
                  </button>
                </div>
              </div>

              {/* Project 3 */}
              <div className="bg-gray-50 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col">
                <div className="relative overflow-hidden h-48">
                  <img src="https://placehold.co/800x600/B8BCBC/FFFFFF?text=Project+3" alt="Project 3" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-neutral-200 text-neutral-700">HTML/CSS</span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-200 text-gray-700">JavaScript</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">創意形象網站</h3>
                  <p className="text-gray-600 mb-4 text-sm flex-grow">
                    為一間設計工作室打造的形象官網，大量運用 CSS 動畫與捲動視差效果，營造強烈的視覺衝擊力，獲得客戶高度評價。
                  </p>
                  <button className="inline-flex items-center text-primary font-medium hover:underline text-sm self-start">
                    查看詳情 <ArrowRight size={16} className="ml-1" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="py-24 bg-gray-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">聯絡方式</h2>
              <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-6"></div>
              <p className="text-gray-600 max-w-2xl mx-auto">如果您對我的作品感興趣，或者有任何合作機會，歡迎隨時與我聯繫！</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
              {/* Contact Info */}
              <div className="bg-primary p-10 text-white flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold mb-6">讓我們聊聊吧！</h3>
                  <p className="text-white/90 mb-10 leading-relaxed">
                    無論是討論專案、技術交流，還是純粹想交個朋友，我都非常樂意。您可以透過表單發送訊息，資料將會透過 API 寫入您的 AWS 資料庫。
                  </p>
                  
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                        <Mail size={20} />
                      </div>
                      <span className="font-medium text-lg">hello@example.com</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                        <Phone size={20} />
                      </div>
                      <span className="font-medium text-lg">+886 912 345 678</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                        <MapPin size={20} />
                      </div>
                      <span className="font-medium text-lg">台北市, 台灣</span>
                    </div>
                  </div>
                </div>
                
                <div className="mt-12 flex gap-4">
                  <a href="#" className="w-10 h-10 rounded-full bg-white/20 hover:bg-white hover:text-primary flex items-center justify-center transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/20 hover:bg-white hover:text-primary flex items-center justify-center transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-white/20 hover:bg-white hover:text-primary flex items-center justify-center transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                  </a>
                </div>
              </div>

              {/* Contact Form connected to Next.js API */}
              <div className="p-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">姓名</label>
                    <input 
                      type="text" id="name" name="name" 
                      value={formData.name} onChange={handleInputChange}
                      placeholder="您的名字" required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" 
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">電子郵件</label>
                    <input 
                      type="email" id="email" name="email" 
                      value={formData.email} onChange={handleInputChange}
                      placeholder="your@email.com" required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" 
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">訊息內容</label>
                    <textarea 
                      id="message" name="message" rows={4} 
                      value={formData.message} onChange={handleInputChange}
                      placeholder="想對我說什麼呢？" required
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-gray-50 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none"
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary-dark disabled:opacity-70 disabled:cursor-not-allowed text-white font-medium py-3 px-4 rounded-lg shadow-md transition-all flex justify-center items-center gap-2"
                  >
                    {isSubmitting ? (
                      <><Loader2 size={20} className="animate-spin" /> 送出中...</>
                    ) : (
                      <><Send size={20} /> 送出訊息</>
                    )}
                  </button>

                  {/* Status Messages */}
                  {submitStatus === 'success' && (
                    <div className="p-4 rounded-lg bg-green-50 text-green-700 text-center font-medium border border-green-200">
                      ✅ 訊息已成功送出！我會盡快回覆您。
                    </div>
                  )}
                  {submitStatus === 'error' && (
                    <div className="p-4 rounded-lg bg-red-50 text-red-700 text-center font-medium border border-red-200">
                      ❌ 送出失敗，請檢查 API 設定或稍後再試。
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 border-t border-gray-800 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} 你的名字. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}