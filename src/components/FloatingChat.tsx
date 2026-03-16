import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';

const FloatingChat = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleOpenChat = () => setIsOpen(true);
    window.addEventListener('open-chat', handleOpenChat);
    return () => window.removeEventListener('open-chat', handleOpenChat);
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-[340px] md:w-[380px] bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-gray-100 overflow-hidden mb-4 pointer-events-auto"
          >
            {/* Popup Header */}
            <div className="bg-[#FEE500] p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center font-bold text-[#3C1E1E]">S</div>
                <div>
                  <h3 className="text-[15px] font-bold text-[#3C1E1E] leading-tight">세모페이 실시간 상담</h3>
                  <p className="text-[11px] text-[#8D4004] font-medium">보통 1분 이내에 답변합니다</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-black/5 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5 text-[#3C1E1E]" />
              </button>
            </div>

            {/* Popup Content */}
            <div className="h-[350px] bg-[#F5F5F5] p-4 overflow-y-auto space-y-4">
              <div className="flex items-start gap-2">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm font-bold text-[10px] text-[#3C1E1E]">세모</div>
                <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm text-[14px] text-[#191919] max-w-[85%] leading-relaxed">
                  안녕하세요! 무엇을 도와드릴까요?<br />
                  세모페이는 24시간 전문 상담원이<br />
                  가장 빠른 도움을 드리고 있습니다.
                </div>
              </div>
              <div className="flex justify-center">
                <span className="text-[11px] text-gray-400 bg-white/50 px-3 py-1 rounded-full">오후 3:57 상담 시작됨</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shrink-0 shadow-sm font-bold text-[10px] text-[#3C1E1E]">세모</div>
                <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm text-[14px] text-[#191919] max-w-[85%]">
                  상담을 원하시는 내용을 남겨주시면<br />
                  즉시 답변 도와드리겠습니다. 😊
                </div>
              </div>
            </div>

            {/* Popup Footer */}
            <div className="p-4 bg-white border-t border-gray-100 flex items-center gap-2">
              <input 
                type="text" 
                placeholder="메시지를 입력하세요..." 
                className="flex-1 bg-gray-50 border-none focus:ring-kakao-yellow rounded-full px-4 py-2.5 text-[14px] outline-none"
              />
              <button className="w-10 h-10 bg-[#FEE500] rounded-full flex items-center justify-center hover:bg-[#FDD835] transition-colors shadow-sm">
                <Send className="w-4 h-4 text-[#3C1E1E]" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            className="bg-white text-[#191919] text-[14px] font-[600] px-4 py-2.5 rounded-2xl shadow-[0_4px_15px_rgba(0,0,0,0.15)] mb-3 relative animate-bounce pointer-events-auto border border-gray-100"
          >
            실시간 상담하기 👋
            <div className="absolute -bottom-2 right-6 w-4 h-4 bg-white transform rotate-45 border-r border-b border-gray-100 shadow-[2px_2px_4px_rgba(0,0,0,0.05)]"></div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-[60px] h-[60px] bg-[#FEE500] hover:bg-[#FDD835] rounded-full shadow-[0_10px_30px_rgba(254,229,0,0.4)] flex items-center justify-center transition-all hover:scale-105 active:scale-95 pointer-events-auto relative cursor-pointer"
        aria-label="라이브챗 열기"
      >
        <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-red-500 border-2 border-[#FEE500] rounded-full animate-pulse z-10"></span>
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X className="w-7 h-7 text-[#3C1E1E]" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
            >
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-[30px] h-[30px] fill-[#3C1E1E]">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 2.66 1.05 5.08 2.8 6.94L3 22l5.46-1.74C9.59 20.83 10.76 21 12 21c5.52 0 10-4.48 10-10S17.52 2 12 2z"/>
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
};

export default FloatingChat;
