import React, { useState } from 'react';
import { 
  CheckCircle2, 
  BrainCircuit, 
  Globe2, 
  Headphones, 
  MessageSquare, 
  Sparkles, 
  TrendingUp, 
  AlertTriangle,
  Clock,
  ArrowRight
} from 'lucide-react';

export default function App() {
  // ==========================================
  // 1. 狀態管理區 (State Management)
  // ==========================================
  const [studentName, setStudentName] = useState('');
  const [studentEmail, setStudentEmail] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // ⚠️ 請在這裡貼上你從 Google Apps Script 取得的「網頁應用程式網址」
  const GAS_URL = 'YOUR_GAS_API_URL_HERE'; 

  // ==========================================
  // 2. 業務邏輯區 (Business Logic)
  // ==========================================
  const handleFormSubmit = async (event) => {
    event.preventDefault(); 
    if (isLoading) return;

    setIsLoading(true);

    const requestData = {
      name: studentName,
      email: studentEmail,
      phone: studentPhone
    };

    try {
      // 呼叫 Google Apps Script API 送出資料
      await fetch(GAS_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestData)
      });

      setIsSubmitted(true);
    } catch (error) {
      console.error('報名發生錯誤：', error);
      alert('抱歉，報名系統發生一點小狀況，請稍後再試！');
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToCTA = () => {
    const ctaSection = document.getElementById('cta-section');
    if (ctaSection) {
      ctaSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // ==========================================
  // 3. 畫面渲染區 (UI Render)
  // ==========================================
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      
      {/* Section 1: Hero Section */}
      <section className="bg-slate-900 text-white pt-20 pb-24 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
           <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
           <div className="absolute top-1/2 -left-24 w-72 h-72 bg-purple-500 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="inline-block bg-blue-600 text-white text-sm font-bold px-4 py-1 rounded-full mb-6">
            🚀 突破學習瓶頸的全新解法
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            想把英文學好，甚至靠語言接案賺錢，<br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">
              但卻一直卡在「學了又忘」？
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
            别再死記硬背！用 <strong className="text-white">AI 輔助 + 科學化教學</strong>，把過去要學 3 年的英文，壓縮在 <strong>90 分鐘直播課</strong> 說清楚。<br/>
            超過 2,000 位學員已找到屬於自己的「英文突破點」，最快 30 天實現流利溝通。
          </p>
          
          <button 
            onClick={scrollToCTA}
            className="group bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white text-xl font-bold py-4 px-10 rounded-full shadow-lg transform transition-all hover:scale-105 flex items-center justify-center mx-auto"
          >
            免費搶佔名額｜限時開放
            <ArrowRight className="ml-2 w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
          <p className="mt-4 text-sm text-gray-400">
            🤖 AI 英文教學實戰課・90 分鐘免費直播｜本場結束恢復原價 NT$3,600
          </p>
        </div>
      </section>

      {/* Section 2: Feature Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">你是不是也卡在這些地方？</h2>
            <p className="text-lg text-gray-600">無論你是想考證照、出國工作，或單純想流利溝通，都會卡在同樣幾關：</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              { icon: AlertTriangle, title: "想學但沒方向", desc: "單字書買了一堆，卻不知道從哪裡開始背才不會忘？" },
              { icon: MessageSquare, title: "死背文法沒用", desc: "背了所有文法規則，開口時腦袋卻一片空白，講不出一句完整的話？" },
              { icon: Headphones, title: "聽力如鴨子聽雷", desc: "看電影沒字幕就聽不懂，其實是因為你「聽力訓練」方法完全錯了。" },
              { icon: Globe2, title: "沒環境不敢開口", desc: "沒有外籍友人，也沒有練習對象，導致英文一直是「看得到、寫得出，就是說不出」。" },
              { icon: Clock, title: "時間碎片化", desc: "每天工作忙碌，根本擠不出 1 小時完整上課，覺得英文進步遙遙無期？" }
            ].map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
                <div className="bg-red-100 text-red-600 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="bg-slate-900 rounded-3xl p-8 md:p-12 text-white text-center shadow-xl">
            <h2 className="text-3xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-blue-300">
              這一堂課，把「語言學習邏輯 × AI」一次給你
            </h2>
            <p className="text-lg text-gray-300 mb-8 max-w-3xl mx-auto">
              我們累積 10 年教學經驗，將科學化的語言學習路徑整理成一套系統。我們發現：學不好不是你不夠聰明，而是你「沒看見自己卡在哪一階」。不僅教你語言，更教你如何用 AI 當你的「24 小時私人家教」。
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h4 className="text-xl font-bold mb-2 flex items-center"><CheckCircle2 className="text-teal-400 mr-2"/> 新手起步</h4>
                <p className="text-gray-400">這 90 分鐘讓你知道「從哪一階開始、AI 如何幫你省下 80% 查字典時間」。</p>
              </div>
              <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h4 className="text-xl font-bold mb-2 flex items-center"><CheckCircle2 className="text-blue-400 mr-2"/> 已經在學的人</h4>
                <p className="text-gray-400">這 90 分鐘讓你看清「現在卡在哪個關卡，哪一個 AI 工具能幫你突破口說障礙」。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Content Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">AI 時代，英文學習的 6 大關鍵技能</h2>
            <p className="text-lg text-gray-600">這 6 個技能，少一個都會卡關。每一項我們都搭配專屬 AI 工具幫你加速！</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: BrainCircuit, title: "核心單字記憶法", desc: "告別死記硬背，用「聯想記憶法」搭配 AI 生成客製化故事，單字過目不忘。" },
              { icon: CheckCircle2, title: "場景式文法拆解", desc: "不講枯燥規則，直接針對「商務 Email、日常對話」拆解高頻句型。" },
              { icon: Headphones, title: "沉浸式聽力訓練", desc: "透過 AI 調整語速與素材，幫你量身打造聽力菜單，讓你從聽懂 30% 到 90%。" },
              { icon: MessageSquare, title: "口說自信建立", desc: "沒人練習？AI 角色扮演（Role-Play）隨時隨地陪你練口說，即時矯正發音。" },
              { icon: Sparkles, title: "AI 即時翻譯與糾錯", desc: "【本堂招牌】寫作有語病？ChatGPT 直接幫你優化成母語人士的邏輯，同步學會正確用法。" },
              { icon: TrendingUp, title: "英文變現力", desc: "如何用英文接案、爭取海外工作，將你的語言能力轉換成實質收入。" }
            ].map((skill, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:-translate-y-1 transition-transform">
                <skill.icon className="w-10 h-10 text-blue-600 mb-6" />
                <h3 className="text-xl font-bold mb-3">{skill.title}</h3>
                <p className="text-gray-600 leading-relaxed">{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Pricing Section */}
      <section className="py-16 px-4 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">這不是普通的說明會，這是一場高濃度實戰課</h2>
          <div className="flex flex-col md:flex-row justify-center items-center gap-6 mt-10">
            <div className="line-through text-blue-200 text-2xl">
              原實體課程定價 NT$ 3,600
            </div>
            <ArrowRight className="hidden md:block w-8 h-8 text-white" />
            <div className="bg-white text-blue-600 text-3xl md:text-4xl font-extrabold py-4 px-8 rounded-2xl shadow-xl transform rotate-1">
              今日限定：免費報名參加
            </div>
          </div>
          <p className="mt-6 text-blue-100">⚠️ 下一輪報名將全面恢復原價，請務必把握本次開放名額。</p>
        </div>
      </section>

      {/* Section 5: Testimonial Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">超過 2,000 位學員真實改變</h2>
            <p className="text-lg text-gray-600">學會正確的方法，英文進步速度比你想像中快得多。</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 relative">
              <div className="text-4xl text-blue-200 absolute top-4 left-4 font-serif">"</div>
              <div className="relative z-10">
                <p className="text-gray-700 text-lg italic mb-6">
                  「以前開會只要輪到我報告，我就緊張到胃痛。上了這堂課後，學會用 AI 先做沙盤推演跟句型拆解，從不敢開口到現在能用英文主持會議，只花了 3 個月！」
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-300 rounded-full mr-4 flex items-center justify-center text-gray-500 overflow-hidden">
                     <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="User Avatar" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Sarah Lin</h4>
                    <p className="text-sm text-gray-500">外商科技業 PM</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 relative">
              <div className="text-4xl text-blue-200 absolute top-4 left-4 font-serif">"</div>
              <div className="relative z-10">
                <p className="text-gray-700 text-lg italic mb-6">
                  「一直覺得沒出國就學不好口說，直到老師教我怎麼設定 AI 角色扮演對話。這套方法讓我省下每個月上萬元的補習費，而且隨時隨地都能練！」
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-300 rounded-full mr-4 flex items-center justify-center text-gray-500 overflow-hidden">
                     <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Kevin" alt="User Avatar" className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Kevin Chen</h4>
                    <p className="text-sm text-gray-500">自由接案設計師</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: CTA Section */}
      <section id="cta-section" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">把座位留給自己，打破傳統學習框架</h2>
          <p className="text-lg text-gray-300 mb-8">
            🎁 準時入場＋全程參與，免費再獲得：<strong className="text-teal-400">「30 天英語口說精準訓練手冊」</strong>
          </p>

          <div className="bg-white rounded-3xl p-8 md:p-10 text-left shadow-2xl relative">
            {isSubmitted ? (
              <div className="text-center py-10">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">報名成功！</h3>
                <p className="text-gray-600">我們已為您保留直播名額，請留意您的 Email 信箱，我們會將專屬直播連結寄給您。</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">您的真實姓名 <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    id="name" 
                    required 
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900 transition-colors"
                    placeholder="例如：王小明"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">常用電子信箱 (將寄送直播連結) <span className="text-red-500">*</span></label>
                  <input 
                    type="email" 
                    id="email" 
                    required 
                    value={studentEmail}
                    onChange={(e) => setStudentEmail(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900 transition-colors"
                    placeholder="例如：example@gmail.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">行動電話 (用於直播前提醒) <span className="text-red-500">*</span></label>
                  <input 
                    type="tel" 
                    id="phone" 
                    required 
                    value={studentPhone}
                    onChange={(e) => setStudentPhone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-gray-900 transition-colors"
                    placeholder="例如：0912345678"
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isLoading}
                  className={`w-full py-4 px-6 rounded-xl text-white text-lg font-bold flex justify-center items-center transition-all ${
                    isLoading 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-xl'
                  }`}
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      資料傳送中...
                    </div>
                  ) : (
                    "免費報名參加 AI 英文實戰課"
                  )}
                </button>
                <p className="text-xs text-center text-gray-500 mt-4">
                  我們將嚴格保密您的個人資料，絕不外洩。
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="bg-slate-950 py-8 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} AI 英文教學實戰課. All Rights Reserved.</p>
      </footer>
    </div>
  );
}