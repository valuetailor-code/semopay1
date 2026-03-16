import { CheckCircle2, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section id="hero" className="relative w-full pt-[100px] pb-16 md:pt-[140px] md:pb-24 overflow-hidden bg-kakao-yellow">
      {/* Background Blobs for Animation */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-white opacity-20 rounded-full filter blur-3xl animate-blob"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] bg-orange-300 opacity-20 rounded-full filter blur-3xl animate-blob" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto max-w-6xl px-5 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-10 md:gap-16">
          
          {/* Left Hero Text Content */}
          <div className="flex-1 text-center md:text-left space-y-6">
            
            {/* Live Indicator Badge */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="inline-flex items-center gap-2 bg-[#C62828] text-white text-[13px] font-bold px-4 py-1.5 rounded-full shadow-lg"
            >
              <span className="relative flex w-2.5 h-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-kakao-yellow opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-kakao-yellow"></span>
              </span>
              <span>24시간 실시간 상담 운영 중</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-h1 text-[32px] md:text-[42px] font-extrabold leading-[1.25] tracking-tight text-[#191919]"
            >
              급한 자금, 3분안에 해결<br />
              <span className="relative inline-block text-[#8D4004]">
                <span className="relative z-10">소액결제 현금화 서비스</span>
                <span className="absolute bottom-1 left-0 w-full h-2 bg-white -z-10 opacity-60 rounded-sm transform -rotate-1"></span>
              </span>
            </motion.h1>

            {/* Feature List (White Glassmorphism Box) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="bg-white/40 backdrop-blur-sm rounded-2xl p-5 md:p-0 md:bg-transparent md:backdrop-filter-none text-left inline-block w-full max-w-md"
            >
              <ul className="space-y-3 font-body1 text-[#333333]">
                <li className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-kakao-brown flex items-center justify-center shrink-0 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 text-kakao-yellow" />
                  </span>
                  <span className="text-[15px] text-[#191919] tracking-tight"><strong>미납·연체·정책</strong>도 바로 해결해 드려요</span>
                </li>
                <li className="flex items-center gap-3 mt-3">
                  <span className="w-6 h-6 rounded-full bg-kakao-brown flex items-center justify-center shrink-0 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 text-kakao-yellow" />
                  </span>
                  <span className="text-[15px] text-[#191919] tracking-tight"><strong>입금까지 딱 3분이면 끝나요</strong></span>
                </li>
                <li className="flex items-center gap-3 mt-3">
                  <span className="w-6 h-6 rounded-full bg-kakao-brown flex items-center justify-center shrink-0 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 text-kakao-yellow" />
                  </span>
                  <span className="text-[15px] text-[#191919] tracking-tight"><strong>업계 최고 금액</strong>으로 지급해 드려요</span>
                </li>
                <li className="flex items-center gap-3 mt-3">
                  <span className="w-6 h-6 rounded-full bg-kakao-brown flex items-center justify-center shrink-0 shadow-sm">
                    <CheckCircle2 className="w-4 h-4 text-kakao-yellow" />
                  </span>
                  <span className="text-[15px] text-[#191919] tracking-tight"><strong>개인정보 100% 비밀 보장</strong> 및 기록 삭제</span>
                </li>
              </ul>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col md:flex-row items-center gap-3 justify-center md:justify-start pt-4 md:pt-0 md:mt-4"
            >
              <button 
                type="button" 
                onClick={() => window.dispatchEvent(new CustomEvent('open-chat'))}
                className="btn-hero w-full md:w-auto group shadow-xl flex items-center justify-center whitespace-nowrap"
              >
                <MessageCircle className="w-5 h-5 mr-2.5 fill-current text-kakao-yellow" />
                실시간 상담하기
                <svg className="w-3 h-3 ml-2 opacity-50 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7"></path>
                </svg>
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-[13px] text-kakao-brown font-medium px-2 opacity-80 mt-2 text-center md:text-left"
            >
              * 신용등급에 영향 없음
            </motion.div>

          </div>

          {/* Right Simulation Card Container */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex-1 w-full flex justify-center md:justify-end relative mt-8 md:mt-0"
          >
            <div className="simulation-card w-[320px] md:w-[360px] p-6 relative animate-float">
              
              {/* 정책불가 승인성공 뱃지 */}
              <div className="absolute -right-2 md:-right-4 top-8 md:top-10 bg-white p-3 rounded-lg shadow-xl border border-gray-100 flex items-center gap-3 animate-bounce z-20" style={{ animationDuration: '3s' }}>
                <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center shrink-0">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="md:w-[28px] md:h-[28px]">
                    <path d="M20 6L9 17L4 12" stroke="#14532D" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" transform="translate(0, 3)"/>
                    <path d="M20 6L9 17L4 12" stroke="#22C55E" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M20 6L9 17L4 12" stroke="#4ADE80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" transform="translate(0, -1)" opacity="0.5"/>
                  </svg>
                </div>
                <div className="flex flex-col gap-0.5">
                  <p className="text-[9px] md:text-[10px] text-gray-400 font-bold m-0 leading-none">정책불가</p>
                  <p className="text-[11px] md:text-[12px] font-bold text-[#191919] m-0 leading-none">승인 성공!</p>
                </div>
              </div>

              <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 rounded-xl bg-kakao-yellow flex items-center justify-center shrink-0 shadow-md ring-1 ring-black/5">
                    <span className="font-bold text-kakao-brown text-xl">S</span>
                  </div>
                  <span className="font-bold text-[#191919]">세모페이 상품안내</span>
                </div>
                <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-500">Processing</span>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">폰</div>
                      <div>
                        <p className="text-[11px] text-gray-500">휴대폰 소액결제 현금화</p>
                        <p className="text-[13px] font-bold text-[#333333]">SKT / KT / LG / 알뜰폰</p>
                      </div>
                    </div>
                    <span className="text-[13px] font-bold text-[#191919]">1,000,000원</span>
                  </div>
                  
                  <div className="flex justify-between items-center bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">콘</div>
                      <div>
                        <p className="text-[11px] text-gray-500">정보·콘텐츠이용료 현금화</p>
                        <p className="text-[13px] font-bold text-[#333333]">구글 아이디 / 게임·앱내결제</p>
                      </div>
                    </div>
                    <span className="text-[13px] font-bold text-[#191919]">1,000,000원</span>
                  </div>

                  <div className="flex justify-between items-center bg-gray-50 p-2.5 rounded-xl border border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow-sm">카드</div>
                      <div>
                        <p className="text-[11px] text-gray-500">신용카드 현금화</p>
                        <p className="text-[13px] font-bold text-[#333333]">전 카드사 가능</p>
                      </div>
                    </div>
                    <span className="text-[13px] font-bold text-[#191919]">한도 무제한</span>
                  </div>
                </div>

                <div className="relative h-px bg-gray-200 my-2">
                  <div className="absolute left-1/2 -top-2.5 transform -translate-x-1/2 w-5 h-5 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-400 text-[10px]">
                    ▼
                  </div>
                </div>

                <div className="bg-kakao-brown p-4 rounded-xl text-white shadow-lg relative overflow-hidden">
                  <div className="absolute right-0 top-0 w-20 h-20 bg-kakao-yellow rounded-full filter blur-xl opacity-20 transform translate-x-1/2 -translate-y-1/2"></div>
                  <div className="flex justify-between items-end mb-1">
                    <p className="text-[12px] text-gray-300">최대 확보 가능 자금</p>
                    <span className="bg-kakao-yellow text-kakao-brown text-[10px] font-bold px-1.5 py-0.5 rounded">즉시지급</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[24px] font-[800] text-kakao-yellow">2,000,000원 +</span>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-2 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-green-500" /> 인증 완료 후 3분 내 입금
                  </p>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;
