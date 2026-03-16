import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const faqs = [
    {
      q: '소액결제 현금화란 무엇인가요?',
      a: '휴대폰 소액결제나 정보이용료(콘텐츠이용료) 등 바로 현금화하기 어려운 결제 한도를, <strong className="text-[#333333]">업계 최저 수수료</strong>로 안전하고 신속하게 현금으로 전환해 드리는 서비스입니다.'
    },
    {
      q: '입금까지 얼마나 걸리나요?',
      a: '신청서 작성 후 전문 상담원의 안내에 따라 진행되며, 본인 확인 절차가 완료되는 즉시 <strong className="text-[#333333]">3분 이내에 입금이 완료</strong>됩니다. 365일 24시간 언제나 동일하게 처리됩니다.'
    },
    {
      q: '수수료는 어떻게 되나요?',
      a: '세모페이는 과도한 수수료를 요구하지 않습니다. 업계 최저 수준의 수수료를 투명하게 안내해 드리며, 상담 과정에서 <strong className="text-[#333333]">숨겨진 추가 비용 없이 정확한 입금액</strong>을 확인하실 수 있습니다.'
    },
    {
      q: '개인정보는 안전한가요?',
      a: '네, 안전합니다. 세모페이는 <strong className="text-[#333333]">정식 등록 업체</strong>이며, 고객님의 개인정보를 최우선으로 보호합니다. 본인 확인에 필요한 최소한의 정보는 인증 완료 후 즉시 안전하게 파기됩니다.'
    },
    {
      q: '정책이나 미납이 있어도 가능한가요?',
      a: '통신사 정책이나 미납 이력으로 인해 소액결제가 제한된 경우에도 이용이 가능할 수 있습니다. 전문 상담원이 고객님의 상황에 맞는 <strong className="text-[#333333]">최적의 해결 방법</strong>을 찾아드리니, 먼저 편하게 문의해주세요.'
    }
  ];

  return (
    <section id="faq" className="w-full py-20 md:py-32 bg-[#F8F9FA] safe-area-padding">
      <div className="container max-w-4xl mx-auto px-5 md:px-8">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-kakao-brown text-[13px] font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-2 mb-4 bg-white shadow-sm border border-gray-100"
          >
            FAQ
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[28px] md:text-[40px] font-extrabold text-[#191919] leading-tight mb-4"
          >
            고객님들이<br />
            <span className="text-[#3C1E1E] shadow-[inset_0_-12px_0_var(--kakao-yellow)]">가장 많이 묻는 질문</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-[16px] md:text-[17px] text-[#666666] leading-relaxed"
          >
            궁금한 점이 있으신가요?<br className="md:hidden" /> 아래에서 확인해보세요.
          </motion.p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              className={`bg-white rounded-2xl border transition-all duration-300 overflow-hidden ${openIndex === index ? 'border-kakao-yellow shadow-md' : 'border-gray-200 hover:border-gray-300'}`}
            >
              <button
                className="w-full px-6 py-5 md:py-6 flex justify-between items-center text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              >
                <span className="font-bold text-[16px] md:text-[18px] text-[#191919] pr-4 flex items-start gap-3">
                  <span className="text-kakao-yellow font-black">Q.</span>
                  {faq.q}
                </span>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${openIndex === index ? 'bg-kakao-yellow text-kakao-brown' : 'bg-gray-100 text-gray-500'}`}>
                  <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} />
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 md:pb-8 pt-2">
                      <div className="flex items-start gap-3 text-[15px] md:text-[16px] text-[#666666] leading-relaxed pl-[32px] md:pl-[36px] border-t border-gray-100 pt-5">
                        <span className="text-gray-400 font-bold hidden md:block">A.</span>
                        <div dangerouslySetInnerHTML={{ __html: faq.a }} className="br-mobile" />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-12 text-center"
        >
          <p className="text-[#666666] text-[15px] mb-4">원하는 답변을 찾지 못하셨나요?</p>
          <a href="#cta" className="inline-flex items-center gap-2 bg-[#333333] hover:bg-[#191919] text-white px-6 py-3 rounded-full text-[15px] font-bold transition-colors shadow-md">
            <MessageCircle className="w-5 h-5" /> 전문 상담원에게 1:1 질문하기
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
