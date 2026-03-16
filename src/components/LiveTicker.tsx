import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

const LiveTicker = () => {
  const [items] = useState([
    { id: 1, name: '김*현', amount: '500,000원', status: '송금완료', time: '방금 전' },
    { id: 2, name: '이*준', amount: '200,000원', status: '입금처리중', time: '1분 전' },
    { id: 3, name: '박*서', amount: '1,000,000원', status: '송금완료', time: '2분 전' },
    { id: 4, name: '최*우', amount: '150,000원', status: '송금완료', time: '5분 전' },
    { id: 5, name: '정*윤', amount: '300,000원', status: '송금완료', time: '7분 전' },
    { id: 6, name: '강*민', amount: '450,000원', status: '송금완료', time: '8분 전' },
    { id: 7, name: '조*아', amount: '1,200,000원', status: '송금완료', time: '10분 전' },
    { id: 8, name: '윤*호', amount: '80,000원', status: '송금완료', time: '12분 전' },
  ]);

  return (
    <div className="w-full mt-12 bg-white/50 backdrop-blur-md border-y border-gray-100 py-6 overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-bg-gray to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-bg-gray to-transparent z-10 pointer-events-none"></div>

      <div className="flex animate-marquee hover:pause whitespace-nowrap">
        {/* original items */}
        <div className="flex gap-4 px-4">
          {items.map((item) => (
            <div 
              key={item.id}
              className="inline-flex items-center gap-4 bg-white px-6 py-4 rounded-2xl shadow-sm border border-gray-100 min-w-[280px]"
            >
              <div className="w-10 h-10 rounded-full bg-kakao-yellow/20 flex items-center justify-center text-[14px] font-bold text-kakao-brown shrink-0">
                {item.name.charAt(0)}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-bold text-[#191919]">{item.name}님</span>
                  <span className="text-[11px] font-bold text-green-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> {item.status}
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-[16px] font-black text-kakao-brown">{item.amount}</span>
                  <span className="text-[11px] text-gray-400">{item.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* duplicated items for seamless loop */}
        <div className="flex gap-4 px-4">
          {items.map((item) => (
            <div 
              key={`dup-${item.id}`}
              className="inline-flex items-center gap-4 bg-white px-6 py-4 rounded-2xl shadow-sm border border-gray-100 min-w-[280px]"
            >
              <div className="w-10 h-10 rounded-full bg-kakao-yellow/20 flex items-center justify-center text-[14px] font-bold text-kakao-brown shrink-0">
                {item.name.charAt(0)}
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <span className="text-[14px] font-bold text-[#191919]">{item.name}님</span>
                  <span className="text-[11px] font-bold text-green-600 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> {item.status}
                  </span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-[16px] font-black text-kakao-brown">{item.amount}</span>
                  <span className="text-[11px] text-gray-400">{item.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 40s linear infinite;
        }
        .hover\\:pause:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};

export default LiveTicker;
