import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <>
      <section id="cta" className="w-full py-20 md:py-32 bg-white safe-area-padding flex flex-col items-center text-center">
        <div className="container max-w-2xl mx-auto px-5 md:px-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[26px] md:text-[40px] font-[900] text-[#191919] leading-snug mb-6 mt-6 md:mt-0 text-center"
          >
            <span className="block md:inline whitespace-nowrap">"가장 많이 주는 곳이 있다고요?</span>
            <br className="hidden md:block" />
            <span className="block md:inline mt-1 whitespace-nowrap">
              <span className="relative inline-block z-10">
                캡처해 오세요
                <span className="absolute bottom-1 left-0 w-full h-3 bg-kakao-yellow -z-10"></span>
              </span>
              {' '}무조건 맞춰드립니다."
            </span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[16px] md:text-[17px] text-[#666666] leading-relaxed mb-10"
          >
            "업계 1위 지급률은 말로만 하는게 아니에요.<br className="md:hidden" />
            단 1%라도 손해 보기 싫다면<br /> 여기서 <strong>마지막으로 비교해 보세요."</strong>
          </motion.p>
          
          <motion.button 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center justify-center bg-kakao-yellow hover:bg-[#FDD835] text-kakao-brown text-[18px] font-bold h-[60px] px-10 rounded-full shadow-lg transition-transform transform hover:-translate-y-1 gap-3 mx-auto kakao-button animate-pulse"
          >
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-[24px] h-[24px] fill-current">
              <path d="M12 2C6.48 2 2 6.48 2 12c0 2.66 1.05 5.08 2.8 6.94L3 22l5.46-1.74C9.59 20.83 10.76 21 12 21c5.52 0 10-4.48 10-10S17.52 2 12 2z"/>
            </svg>
            <span>최저수수료 신청하기</span>
          </motion.button>
          
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-6 flex flex-col gap-2 text-[13px] text-[#888888]"
          >
            <p className="flex items-center justify-center">
              <svg className="w-4 h-4 text-kakao-brown mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              조회 기록은 남지 않습니다.
            </p>
            <p className="flex items-center justify-center">
              <svg className="w-4 h-4 text-kakao-brown mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              상담 종료 시 모든 내용은 즉시 파기됩니다.
            </p>
          </motion.div>
        </div>
      </section>

      <footer className="bg-[#F9F9F9] border-t border-gray-200 pt-12 pb-16 safe-area-padding">
        <div className="container max-w-6xl mx-auto px-5 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-6 mb-10 pb-8 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <div className="text-2xl font-black tracking-tighter text-[#1A1A1A]">
                세모<span className="text-[#FF3B30]">페이</span>
              </div>
            </div>
            <div className="flex gap-6 text-[14px]">
              <a href="#" className="text-[#555555] hover:text-[#191919] transition-colors">서비스 이용약관</a>
              <a href="#" className="font-bold text-[#333333] hover:text-[#191919] transition-colors">개인정보처리방침</a>
            </div>
          </div>
          
          <div className="mb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-2 gap-x-8 text-[13px] text-[#666666] mb-6">
              <div><span className="font-bold text-[#333333] mr-2">상호명</span> 세모페이</div>
              <div><span className="font-bold text-[#333333] mr-2">운영주체</span> 세모페이 관리자</div>
              <div><span className="font-bold text-[#333333] mr-2">이메일</span> help@semopay.com</div>
              <div><span className="font-bold text-[#333333] mr-2">운영시간</span> 24시간 연중무휴 상담 가능</div>
            </div>
          </div>
          
          <div className="bg-[#F0F0F0] rounded-xl p-5 text-[12px] text-[#888888] leading-relaxed space-y-1.5">
            <h5 className="font-bold text-[#555555] mb-2">서비스 이용 안내 및 유의사항</h5>
            <p>본 서비스는 대출이나 여신 행위가 아닌, 소비자가 구매한 상품을 매입하여 현금으로 정산하는 서비스입니다.</p>
            <p>상품 종류 및 거래 조건에 따라 확인을 거치며, 매입 승인 시 입금은 3분 이내 즉시 지급됩니다.</p>
            <p>본인 인증 및 상품 유효성 검증 절차가 있을 수 있으며, 일부 조건에서는 지급이 지연될 수 있습니다.</p>
            <p>신청 후 취소 또는 환불은 불가능할 수 있으니 반드시 정책을 확인하시기 바랍니다.</p>
            <p>본 서비스는 불법 대부업과 무관하며 대부업법상 금융상품을 취급하지 않습니다.</p>
          </div>
          
          <div className="mt-8 text-center text-[11px] text-[#999999]">
            COPYRIGHT © SEMOPAY. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
