import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const RatesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  return (
    <section id="rates" ref={sectionRef} className="w-full py-14 md:py-32 bg-white overflow-hidden">
      <div className="container max-w-6xl mx-auto px-5 md:px-8">
        {/* 헤더 */}
        <div className="text-center mb-14">
          <div className="unified-badge mb-4 mx-auto w-fit">
            <span className="live-dot"></span>
            <span>소액결제 지급률</span>
          </div>
          <h2 className="text-[28px] md:text-[42px] font-[800] text-[#191919] leading-[1.2]">
            타사와의 차이는<br />
            <span className="relative inline-block text-[#3C1E1E]">
              <span className="relative z-10">지급률이 증명합니다</span>
              <span className="absolute bottom-2 left-0 w-full h-3 bg-[#FEE500] -z-10 opacity-60"></span>
            </span>
          </h2>
          <p className="text-[16px] md:text-[17px] text-[#666666] mt-4 text-center break-keep">
            비교해보면 바로 알 수 있어요.<br className="md:hidden" />
            지급률 차이가 분명하게 드러나니까요.
          </p>
        </div>

        {/* 게이지 카드들 */}
        <div className="flex flex-col lg:flex-row items-end justify-center gap-8 lg:gap-6 mb-16">
          
          {/* 정보/콘텐츠 */}
          <div className="gauge-wrapper gauge-side left w-full max-w-[320px] mx-auto lg:max-w-none lg:w-1/3 order-2 lg:order-1">
            <div className="relative w-[220px] h-[220px] mx-auto group">
              <div className="gauge-aura bg-blue-100/30"></div>
              <svg viewBox="0 0 36 36" className="circular-chart drop-shadow-sm">
                <path className="circle-bg stroke-gray-100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path className={`circle stroke-blue-400 ${isVisible ? 'animate-progress' : ''}`} style={{ strokeDasharray: '85, 100' }} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <div className="gauge-text-container">
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-gray-400 text-[12px] font-bold mb-0">정보/콘텐츠</span>
                  <div className="flex items-baseline text-[#191919]">
                    <span className="text-[32px] font-[900] tracking-tighter">60~85</span>
                    <span className="text-[16px] font-bold ml-0.5">%</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-[24px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 mt-6 md:mt-8">
              <div className="flex justify-between items-center border-b border-gray-50 pb-4 mb-4">
                <span className="text-[14px] text-gray-400 font-bold">최대 한도</span>
                <span className="text-[17px] font-[900] text-[#191919]">100만원</span>
              </div>
              <div className="space-y-2">
                <div className="text-[13px] text-gray-600 flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-blue-500" />
                  구글·애플·원스토어 OK
                </div>
                <div className="text-[13px] text-gray-600 flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-blue-500" />
                  타사 대비 최고 수준 지급
                </div>
              </div>
            </div>
          </div>

          {/* 휴대폰 소액결제 (BEST CHOICE) */}
          <div className="gauge-wrapper gauge-center w-full max-w-[320px] mx-auto lg:max-w-none lg:w-1/3 order-1 lg:order-2 -mt-6 lg:-mt-10 lg:mt-0 relative z-10">
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-[#3C1E1E] text-[#FEE500] px-5 py-2 rounded-full font-black text-[14px] shadow-xl z-20 animate-bounce whitespace-nowrap border-2 border-white/20">
              <span className="mr-1.5">🔥</span> 업계 1위 지급률
            </div>
            <div className="relative w-[260px] h-[260px] mx-auto lg:w-[290px] lg:h-[290px] group">
              <div className="gauge-aura bg-kakao-yellow/20 animate-pulse"></div>
              <svg viewBox="0 0 36 36" className="circular-chart drop-shadow-md">
                <path className="circle-bg stroke-gray-100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path className={`circle stroke-[#FEE500] ${isVisible ? 'animate-progress' : ''}`} style={{ strokeDasharray: '90, 100' }} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <div className="gauge-text-container">
                <div className="w-14 h-14 bg-kakao-yellow rounded-2xl flex items-center justify-center mb-2 shadow-lg group-hover:rotate-12 transition-transform">
                  <svg className="w-8 h-8 text-kakao-brown" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-kakao-brown font-black text-[18px] mb-0 tracking-tight">휴대폰 소액결제</span>
                  <div className="flex items-baseline text-[#191919] -mt-1">
                    <span className="text-[48px] font-[900] tracking-tighter leading-none">90</span>
                    <span className="text-[24px] font-bold ml-1">%</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-[32px] p-8 shadow-[0_20px_50px_rgb(0,0,0,0.08)] border-2 border-kakao-yellow/30 mt-6 md:mt-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-16 h-16 bg-kakao-yellow/10 rounded-bl-[100%]"></div>
               <div className="flex justify-between items-center border-b border-gray-100 pb-5 mb-5">
                <span className="text-[15px] text-gray-500 font-bold">최대 한도</span>
                <span className="text-[20px] font-[900] text-kakao-brown">100만원</span>
              </div>
              <div className="space-y-3">
                <div className="text-[14px] text-[#333] flex items-center gap-3 font-bold">
                  <div className="w-5 h-5 bg-kakao-yellow rounded-full flex items-center justify-center text-[10px]">✔</div>
                  미납·정책 걸려도 즉시 가능
                </div>
                <div className="text-[14px] text-[#333] flex items-center gap-3 font-bold">
                  <div className="w-5 h-5 bg-kakao-yellow rounded-full flex items-center justify-center text-[10px]">✔</div>
                  타사 대비 무조건 +5% 이상
                </div>
              </div>
            </div>
          </div>

          {/* 신용카드 */}
          <div className="gauge-wrapper gauge-side right w-full max-w-[320px] mx-auto lg:max-w-none lg:w-1/3 order-3 lg:order-3">
            <div className="relative w-[220px] h-[220px] mx-auto group">
              <div className="gauge-aura bg-orange-100/30"></div>
              <svg viewBox="0 0 36 36" className="circular-chart drop-shadow-sm">
                <path className="circle-bg stroke-gray-100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path className={`circle stroke-orange-400 ${isVisible ? 'animate-progress' : ''}`} style={{ strokeDasharray: '92, 100' }} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <div className="gauge-text-container">
                <div className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                  <svg className="w-6 h-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                  </svg>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-gray-400 text-[12px] font-bold mb-0">신용카드</span>
                  <div className="flex items-baseline text-[#191919]">
                    <span className="text-[32px] font-[900] tracking-tighter">92</span>
                    <span className="text-[16px] font-bold ml-0.5">%</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-[24px] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 mt-6 md:mt-8">
              <div className="flex justify-between items-center border-b border-gray-50 pb-4 mb-4">
                <span className="text-[14px] text-gray-400 font-bold">최대 한도</span>
                <span className="text-[17px] font-[900] text-[#191919]">무제한</span>
              </div>
              <div className="space-y-2">
                <div className="text-[13px] text-gray-600 flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-orange-500" />
                  모든 카드사 할부 가능
                </div>
                <div className="text-[13px] text-gray-600 flex items-center gap-2 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-orange-500" />
                  기록 없는 깔끔한 처리
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 하단 안내 박스 */}
        <div className="trust-box p-6 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 rounded-[32px] mt-10 md:mt-20 bg-gray-50/50 border border-gray-100 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-kakao-yellow"></div>
          <div className="flex items-start gap-6 relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center shrink-0 border border-gray-100">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#F57C00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </div>
            <div>
              <h4 className="text-[20px] font-black text-[#191919] mb-3 flex items-center gap-2">
                안내받은 금액, <span className="text-kakao-brown">입금 때까지 100% 유지</span>
                <CheckCircle2 className="text-green-500 w-5 h-5" />
              </h4>
              <p className="text-[15px] md:text-[16px] text-gray-500 leading-relaxed font-medium">
                일부 업체는 높은 지급률로 유인한 후 입금 시점에 말을 바꿉니다.<br className="hidden md:block" />
                세모페이는 <strong>상담 시 확정한 금액 그대로</strong>를 보장하며, 어떠한 수수료 장난도 치지 않습니다.
              </p>
            </div>
          </div>
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('open-chat'))} 
            className="w-full md:w-auto shrink-0 bg-[#3C1E1E] text-white px-8 py-4 rounded-full text-[16px] font-black transition-all hover:bg-black shadow-xl flex items-center justify-center gap-3 group hover:-translate-y-1"
          >
            내 지급률 정확히 확인하기
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default RatesSection;
