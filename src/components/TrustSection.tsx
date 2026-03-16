import { motion, useInView } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';

const TrustSection = () => {
  const [timerText, setTimerText] = useState('00:00');
  const timerRef = useRef(null);
  const isInView = useInView(timerRef, { once: true });

  useEffect(() => {
    if (isInView) {
      let seconds = 0;
      const targetSeconds = 180; // 03:00
      const duration = 1500; // 1.5s animation
      const interval = duration / targetSeconds;

      const timer = setInterval(() => {
        seconds += 2; // Fast count up
        if (seconds >= targetSeconds) {
          seconds = targetSeconds;
          clearInterval(timer);
        }
        const m = Math.floor(seconds / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        setTimerText(`${m}:${s}`);
      }, interval);

      return () => clearInterval(timer);
    }
  }, [isInView]);

  const whyData = [
    {
      title: '타업체 거절?\n우리는 승인율 92%',
      desc: '"여기도 안 되면 포기하세요."라는 말을 들을 정도로 자신 있습니다. 5년간 쌓인 미납·정책 우회 데이터베이스로 막혀있는 한도까지 찾아내 현금화해 드립니다.',
      icon: '✓',
      isMain: true,
      stats: {
        normal: '60%',
        us: '92%',
        highlight: '타사 대비 승인율 +32% UP'
      }
    },
    {
      title: '기다림 없는\n3분 총알 입금',
      desc: '상담부터 입금까지 평균 3분 12초.\n자동 송금 시스템으로 즉시 처리됩니다.',
      icon: '⚡',
      isSpeed: true,
      time: '03:00'
    },
    {
      title: '수수료 정찰제',
      desc: '"얼마까지 돼요?" 간보지 않아요. 상담 때 약속한 금액 100% 그대로 입금해 드립니다.',
      icon: '💳'
    },
    {
      title: '기록 안심 삭제',
      desc: '거래 끝나면 개인정보는 먼지처럼 사라져요. \'안심 삭제 솔루션\'이 24시간 돌아가니까요.',
      icon: '🔒'
    },
    {
      title: '24시간 연중무휴',
      desc: '주말, 공휴일, 새벽에도 멈춤 없이! 언제든 톡 주시면 바로 해결해 드립니다.',
      icon: '🎧'
    }
  ];

  return (
    <section id="why-us" className="w-full py-10 md:py-28 safe-area-padding bg-[#F8F9FA]">
      <div className="container max-w-6xl mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-kakao-yellow bg-kakao-brown text-[13px] font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-2 mb-4 shadow-md"
            >
              <span className="text-[10px]">⭐</span> 세모페이가 특별한 이유
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-[28px] md:text-[40px] font-[900] text-[#191919] leading-[1.15]"
            >
              왜 다들 <span className="text-kakao-brown shadow-[inset_0_-12px_0_var(--kakao-yellow)]">세모페이</span>만<br />
              고집할까요?
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[16px] md:text-[17px] text-[#666666] font-medium max-w-md leading-relaxed"
          >
            단순 친절을 넘어선 <strong>확실한 데이터와 시스템.</strong><br />
            결과로 증명하는 세모페이만의 원칙을 확인하세요.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(240px,auto)] max-w-[320px] md:max-w-none mx-auto">
          {whyData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`
                bg-white rounded-3xl p-6 md:p-8 flex flex-col group border border-gray-100 hover:shadow-xl hover:border-kakao-yellow/50 transition-all duration-300 relative overflow-hidden
                ${item.isMain ? 'md:col-span-2 md:row-span-2 justify-between bg-gradient-to-br from-white to-[#FFFDE7]' : ''}
                ${item.isSpeed ? 'md:row-span-2 justify-between isolate bg-kakao-brown text-white' : 'flex flex-col md:flex-row items-center md:items-start gap-6'}
              `}
            >
              {item.isMain && (
                <div className="absolute -right-10 -top-10 w-64 h-64 bg-kakao-yellow rounded-full blur-3xl opacity-30 pointer-events-none" />
              )}

              {item.isSpeed && (
                <div className="absolute inset-0 bg-gradient-to-br from-kakao-brown to-[#2a1515] -z-10" />
              )}

              {item.isMain ? (
                <>
                  <div className="relative z-10">
                    <div className="w-14 h-14 rounded-2xl bg-kakao-brown text-kakao-yellow flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
                      <i className="fa-solid fa-arrow-trend-up text-2xl"></i>
                    </div>
                    <h3 className="text-[28px] font-[900] text-[#191919] mb-4 leading-tight">
                      타업체 거절?<br />
                      우리는 <span className="text-[#3C1E1E] shadow-[inset_0_-12px_0_var(--kakao-yellow)] px-1">승인율 92%</span>
                    </h3>
                    <p className="text-[#555555] text-[15px] leading-relaxed max-w-md font-medium">
                      "여기도 안 되면 포기하세요."라는 말을 들을 정도로 자신 있습니다.<br />
                      5년간 쌓인 미납·정책 우회 데이터베이스로 막혀있는 한도까지 찾아내 현금화해 드립니다.
                    </p>
                  </div>
                  
                  <div className="relative z-10 mt-10 bg-white/80 backdrop-blur-md rounded-2xl p-6 border border-white/60 shadow-md transform transition-all duration-300 hover:shadow-lg">
                    <div className="flex justify-between items-end text-[13px] font-[800] text-[#3C1E1E] mb-3 px-1">
                      <span>일반 업체 평균</span>
                      <span className="text-[#191919] bg-[#FEE500]/30 px-2 py-0.5 rounded">세모페이</span>
                    </div>
                    <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden flex relative shadow-inner">
                      <div className="h-full bg-gray-400 rounded-l-full gauge-fill" style={{ '--data-width': '60%' } as React.CSSProperties}></div>
                      <div className="h-full bg-[#FEE500] relative flex-1 min-w-0 pointer-events-none gauge-fill" style={{ '--data-width': '32%' } as React.CSSProperties}>
                          <div className="absolute right-0 top-0 w-2 h-full bg-white/60 blur-[2px] animate-pulse pointer-events-none"></div>
                      </div>
                    </div>
                    <div className="flex justify-end mt-3">
                      <span className="text-[12px] bg-[#3C1E1E] text-[#FEE500] px-3 py-1.5 rounded-md font-bold shadow-sm flex items-center gap-1 animate-bounce">
                          <i className="fa-solid fa-arrow-up text-[10px]"></i>
                          타사 대비 승인율 +32% UP
                      </span>
                    </div>
                  </div>
                </>
              ) : item.isSpeed ? (
                <>
                  <div className="border-beam"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#3C1E1E] to-[#2a1515] -z-10"></div>
                  <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#FEE500] rounded-full blur-[60px] opacity-20 z-0"></div>
                  
                  <div className="relative z-10">
                      <div className="speed-icon-wrapper mb-6">
                          <i className="fa-solid fa-bolt text-[#FEE500] text-2xl relative z-10"></i>
                          <div className="speed-icon-bg"></div>
                      </div>
                      <h3 className="text-[24px] font-[900] mb-3 text-white leading-tight">
                          기다림 없는<br />
                          <span className="text-[#FEE500] drop-shadow-[0_0_8px_rgba(254,229,0,0.4)]">3분 총알 입금</span>
                      </h3>
                      <p className="text-[#cccccc] text-[15px] leading-relaxed font-medium">
                          상담부터 입금까지 평균 3분 12초.<br />
                          자동 송금 시스템으로<br />
                          즉시 처리됩니다.
                      </p>
                  </div>

                  <div ref={timerRef} className="speed-timer-container mt-10 relative z-10 flex flex-col items-center">
                      <div className="relative w-40 h-40 md:w-48 md:h-48 mx-auto flex items-center justify-center">
                          <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                              <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-white/10" />
                              <motion.circle 
                                cx="50" cy="50" r="45" stroke="#FEE500" strokeWidth="4" fill="transparent"
                                strokeDasharray="283"
                                initial={{ strokeDashoffset: 283 }}
                                animate={isInView ? { strokeDashoffset: 0 } : {}}
                                transition={{ duration: 1.5, ease: "easeOut" }}
                                strokeLinecap="round"
                              />
                          </svg>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span className="text-[32px] md:text-[40px] font-mono font-[900] text-[#FEE500] drop-shadow-[0_0_15px_rgba(254,229,0,0.5)]">
                              {timerText}
                            </span>
                          </div>
                      </div>
                      <span className="text-white/40 text-[11px] font-bold mt-4 uppercase tracking-[0.2em]">Real-time Matching</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex-1">
                    <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center mb-4 group-hover:rotate-12 group-hover:bg-kakao-yellow/20 transition-all duration-300">
                      <span className="text-2xl">{item.icon}</span>
                    </div>
                    <h3 className="text-[20px] font-bold text-[#191919] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[#666666] text-[14px]">
                      {item.desc}
                    </p>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
