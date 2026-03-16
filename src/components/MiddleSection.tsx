import { motion } from 'framer-motion';

const MiddleSection = () => {
  return (
    <section className="w-full py-20 md:py-32 bg-kakao-brown text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-kakao-yellow opacity-10 rounded-full filter blur-3xl transform translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      
      <div className="container max-w-4xl mx-auto px-5 md:px-8 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-[#2A1515] border border-[#4A2525] rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-kakao-brown via-kakao-yellow to-kakao-brown"></div>
          
          <span className="text-kakao-yellow text-[14px] font-bold px-4 py-1.5 rounded-full border border-kakao-yellow/30 bg-kakao-yellow/10 mb-6 inline-block">
            세모페이 안심 보장제
          </span>
          
          <h2 className="text-[28px] md:text-[42px] font-[900] leading-tight mb-6 text-white">
            미등록 스팸업체 주의!<br />
            <span className="text-kakao-yellow">정식 등록 세모페이</span>에서 안전하게
          </h2>
          
          <p className="text-[16px] md:text-[18px] text-[#DDDDDD] leading-relaxed mb-10 max-w-2xl mx-auto">
            터무니없는 고수율을 제시하며 접근하는 불법 업체를 주의하세요.<br className="hidden md:block" />
            세모페이는 사업자 등록이 완료된 정식 업체로, 법적 보호망 안에서 가장 안전한 거래만을 약속드립니다.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            <div className="bg-[#1F0F0F] rounded-xl p-5 border border-[#3A1D1D]">
              <div className="w-10 h-10 rounded-full bg-kakao-brown/50 text-kakao-yellow flex items-center justify-center mb-3">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h4 className="font-bold text-white mb-1">정식 정산</h4>
              <p className="text-[13px] text-gray-400">숨겨진 수수료 0%</p>
            </div>
            
            <div className="bg-[#1F0F0F] rounded-xl p-5 border border-[#3A1D1D]">
              <div className="w-10 h-10 rounded-full bg-kakao-brown/50 text-kakao-yellow flex items-center justify-center mb-3">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h4 className="font-bold text-white mb-1">안전 거래</h4>
              <p className="text-[13px] text-gray-400">개인정보 유출 원천 차단</p>
            </div>
            
            <div className="bg-[#1F0F0F] rounded-xl p-5 border border-[#3A1D1D]">
              <div className="w-10 h-10 rounded-full bg-kakao-brown/50 text-kakao-yellow flex items-center justify-center mb-3">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h4 className="font-bold text-white mb-1">빠른 송금</h4>
              <p className="text-[13px] text-gray-400">확인 즉시 자동 이체</p>
            </div>
          </div>
          <div className="mt-12 flex justify-center">
            <button
              onClick={() => window.dispatchEvent(new CustomEvent('open-chat'))}
              className="bg-kakao-yellow hover:bg-[#FDD835] text-kakao-brown h-14 px-10 rounded-full text-lg font-black transition-all duration-300 shadow-xl flex items-center gap-3 hover:-translate-y-1 active:scale-95 translate-y-0"
            >
              전문 상담원에게 상담하기
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default MiddleSection;
