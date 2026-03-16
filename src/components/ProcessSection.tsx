import { motion } from 'framer-motion';
import LiveTicker from './LiveTicker';

const ProcessSection = () => {
  const processes = [
    {
      step: 1,
      title: '상담 신청',
      desc: '24시간 언제든 전화 또는\n카톡으로 문의주세요.',
      icon: '💬',
    },
    {
      step: 2,
      title: '한도 확인',
      desc: '본인에게 맞는 최적의\n상품과 한도를 확인합니다.',
      icon: '🔍',
    },
    {
      step: 3,
      title: '결제 진행',
      desc: '안내해드린 절차에 따라\n결제를 진행합니다.',
      icon: '💳',
    },
    {
      step: 4,
      title: '3분 입금',
      desc: '결제 확인 즉시\n고객님 계좌로 입금됩니다.',
      icon: '💸',
    },
  ];

  return (
    <section id="process" className="py-20 md:py-32 bg-bg-gray relative overflow-hidden">
      <div className="container mx-auto max-w-6xl px-5">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[32px] md:text-[42px] font-extrabold text-[#191919] mb-4"
          >
            복잡한 서류 없이 <span className="text-kakao-brown">딱 3분</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-[17px] text-[#666666]"
          >
            누구나 쉽고 빠르게 이용할 수 있는 간편한 절차
          </motion.p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-[4px] bg-gray-200 z-0 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-8 relative z-10">
            {processes.map((proc, index) => (
              <motion.div
                key={proc.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-white rounded-3xl p-8 border border-gray-200 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 relative group"
              >
                <div className="w-14 h-14 bg-white border-2 border-gray-200 rounded-full flex items-center justify-center text-xl font-extrabold text-gray-300 transition-colors duration-300 mb-6 group-hover:bg-kakao-brown group-hover:border-kakao-brown group-hover:text-kakao-yellow">
                  {proc.step}
                </div>
                <div className="text-4xl mb-6 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-300">
                  {proc.icon}
                </div>
                <h3 className="text-[20px] font-bold text-[#191919] mb-3">{proc.title}</h3>
                <p className="text-[15px] text-[#666666] leading-relaxed whitespace-pre-line">
                  {proc.desc}
                </p>
                
                <div className="absolute top-0 left-0 w-full h-[4px] bg-kakao-yellow scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-3xl" />
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-white border border-kakao-yellow/40 rounded-2xl p-6 text-center shadow-soft max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-center gap-4"
        >
          <div className="w-12 h-12 bg-kakao-yellow/20 rounded-full flex items-center justify-center text-2xl">
            💡
          </div>
          <div className="text-left">
            <h4 className="font-bold text-[#191919] text-lg">잠깐! 신분증이나 공인인증서를 요구하나요?</h4>
            <p className="text-[#666666] text-sm mt-1">세모페이는 <strong className="text-kakao-brown">절대</strong> 불필요한 개인정보를 묻거나 보관하지 않습니다.</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <LiveTicker />
        </motion.div>
      </div>
    </section>
  );
};

export default ProcessSection;
