

const ChatSimulationSection = () => {
  return (
    <section id="chat-simulation" className="w-full py-16 md:py-24 bg-[#F2F2F2] safe-area-padding">
      <div className="container max-w-6xl mx-auto px-5 md:px-8 flex flex-col md:flex-row items-center gap-12 md:gap-16">
        
        {/* 텍스트 영역 */}
        <div className="flex-1 text-center md:text-left">
          <span className="unified-badge text-[12px] font-bold px-3 py-1.5 rounded-full mb-4 inline-block shadow-sm">
            실제 상담 대화 팁
          </span>
          <h2 className="text-[28px] md:text-[40px] font-[900] text-[#191919] leading-tight mb-6">
            "인사는 생략하셔도 돼요.<br />
            <span className="relative inline-block px-1">
              <span className="relative z-10">필요한 금액만</span>
              <span className="absolute bottom-1 left-0 w-full h-3 bg-[#FEE500] -z-10 opacity-80 rounded-sm"></span>
            </span>
            톡 주세요."
          </h2>
          <p className="text-[16px] md:text-[17px] text-[#555555] leading-relaxed mb-8">
            복잡한 설명은 뺏습니다. <br className="md:hidden" />1분 뒤에 '얼마 받는지'만 딱 확인하세요.<br />
            <strong>실제 상담 내용을 재구성한 화면입니다.</strong>
          </p>
        </div>

        {/* 폰 모형 영역 */}
        <div className="flex-1 w-full flex justify-center md:justify-center">
          <div className="relative inline-flex items-center">
            
            <div className="relative bg-gray-900 rounded-[45px] p-[10px] shadow-2xl border-[6px] border-gray-800 w-full max-w-[280px] md:max-w-[340px]">
              
              {/* Phone hardware details */}
              <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-[100px] h-[28px] bg-black rounded-full z-20"></div>
              <div className="absolute top-24 -left-[8px] w-[4px] h-10 bg-gray-700 rounded-l-md"></div>
              <div className="absolute top-36 -left-[8px] w-[4px] h-14 bg-gray-700 rounded-l-md"></div>
              <div className="absolute top-28 -right-[8px] w-[4px] h-20 bg-gray-700 rounded-r-md"></div>

              {/* Screen */}
              <div className="bg-[#BACEE0] rounded-[35px] overflow-hidden h-[540px] md:h-[680px] relative flex flex-col w-full">
                
                {/* Chat Header */}
                <div className="bg-[#BACEE0] p-4 pt-12 flex items-center justify-between border-b border-black/5 shadow-sm z-10">
                  <div className="flex items-center gap-3">
                    <button><i className="fa-solid fa-arrow-left text-[#3C1E1E] text-lg"></i></button>
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-[14px] bg-[#FEE500] flex items-center justify-center border border-black/5 shrink-0">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3C1E1E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                            <line x1="9" y1="9" x2="9.01" y2="9" />
                            <line x1="15" y1="9" x2="15.01" y2="9" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="text-[15px] font-bold text-[#3C1E1E]">세모페이 공식상담</h3>
                        <div className="flex items-center gap-1 text-[10px] text-[#666666]">
                          <i className="fa-solid fa-user-group"></i> 24,812
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3 text-[#3C1E1E] text-lg">
                    <i className="fa-solid fa-magnifying-glass"></i>
                    <i className="fa-solid fa-bars"></i>
                  </div>
                </div>

                {/* Chat Body */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide bg-[#BACEE0] flex flex-col pb-6 text-left">
                  <div className="flex justify-center my-2">
                    <span className="bg-black/10 text-white text-[10px] px-3 py-1 rounded-full">
                      2024년 10월 24일 목요일
                    </span>
                  </div>

                  {/* Message 1: User */}
                  <div className="flex items-end justify-end gap-2 chat-message scale-up delay-100">
                    <span className="text-[10px] text-[#555555] mb-1">오전 10:23</span>
                    <div className="bg-[#FEE500] text-[#191919] py-2 px-3 rounded-l-xl rounded-tr-xl rounded-br-[4px] text-[14px] shadow-sm max-w-[85%]">
                      소액결제 88% 진짜 하나요?<br />
                      혹시 나중에 수수료 떼는 거 아니죠? ㅠ
                    </div>
                  </div>

                  {/* Message 2: Agent */}
                  <div className="flex items-start gap-2 chat-message slide-in-left delay-300">
                    <div className="w-9 h-9 rounded-[14px] bg-[#FEE500] flex items-center justify-center border border-black/5 shrink-0 mt-1">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3C1E1E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" />
                          <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                          <line x1="9" y1="9" x2="9.01" y2="9" />
                          <line x1="15" y1="9" x2="15.01" y2="9" />
                      </svg>
                    </div>
                    <div className="flex flex-col gap-1 max-w-[80%]">
                      <span className="text-[12px] text-[#555555] ml-1">세모페이</span>
                      <div className="bg-white text-[#191919] py-2 px-3 rounded-r-xl rounded-tl-xl rounded-bl-[4px] text-[14px] shadow-sm">
                        안녕하세요 고객님! 세모페이는 정식 등록 업체로<br />
                        <strong>상담 때 안내드린 금액 외에 어떠한 추가 수수료도 요구하지 않습니다.</strong> 걱정 마세요 :)
                      </div>
                      <div className="bg-white text-[#191919] py-2 px-3 rounded-r-xl rounded-tl-xl rounded-bl-[4px] text-[14px] shadow-sm">
                        현재 첫 거래 이벤트 적용되셔서 최대 요율 적용 가능하십니다! 👍
                      </div>
                    </div>
                    <span className="text-[10px] text-[#555555] self-end mb-1">오전 10:24</span>
                  </div>

                  {/* Message 3: User */}
                  <div className="flex items-end justify-end gap-2 chat-message scale-up delay-500 mt-4">
                    <span className="text-[10px] text-[#555555] mb-1 text-right">
                      1 <br />오전 10:25
                    </span>
                    <div className="bg-[#FEE500] text-[#191919] py-2 px-3 rounded-l-xl rounded-tr-xl rounded-br-[4px] text-[14px] shadow-sm max-w-[85%]">
                      근데 제가 폰 요금이 좀 미납 상태인데...<br />
                      이건 안되겠죠? ㅠㅠ 정책 불가라고 떠서요
                    </div>
                  </div>

                  {/* Message 4: Agent */}
                  <div className="flex items-start gap-2 chat-message slide-in-left delay-700 mt-4">
                    <div className="w-9 h-9 rounded-[14px] bg-[#FEE500] flex items-center justify-center border border-black/5 shrink-0 mt-1">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3C1E1E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="12" r="10" />
                          <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                          <line x1="9" y1="9" x2="9.01" y2="9" />
                          <line x1="15" y1="9" x2="15.01" y2="9" />
                      </svg>
                    </div>
                    <div className="flex flex-col gap-1 max-w-[80%]">
                      <span className="text-[12px] text-[#555555] ml-1">세모페이</span>
                      <div className="bg-white text-[#191919] py-2 px-3 rounded-r-xl rounded-tl-xl rounded-bl-[4px] text-[14px] shadow-sm">
                        아닙니다! 방법이 있어요 :) <br />
                        일반 결제가 막히더라도, <strong>'콘텐츠 이용료'</strong>나 <strong>'우회 결제 루트'</strong>를 통해 진행 가능합니다.
                      </div>
                      <div className="bg-white text-[#191919] py-2 px-3 rounded-r-xl rounded-tl-xl rounded-bl-[4px] text-[14px] shadow-sm">
                        신용등급 조회 없이 가능 여부만 바로 확인해드릴까요? (1분 소요)
                      </div>
                    </div>
                    <span className="text-[10px] text-[#555555] self-end mb-1">오전 10:26</span>
                  </div>

                  {/* Message 5: User */}
                  <div className="flex items-end justify-end gap-2 chat-message scale-up delay-1000 mt-4">
                    <span className="text-[10px] text-[#555555] mb-1 text-right">
                      1 <br />오전 10:26
                    </span>
                    <div className="bg-[#FEE500] text-[#191919] py-2 px-3 rounded-l-xl rounded-tr-xl rounded-br-[4px] text-[14px] shadow-sm max-w-[85%]">
                      와 대박.. 네 조회해주세요!
                    </div>
                  </div>
                </div>

                {/* Chat Input */}
                <div className="bg-white p-3 pb-6 flex items-center gap-3 border-t border-[#F2F2F2]">
                  <button className="text-[#888888]">
                    <i className="fa-solid fa-plus text-lg"></i>
                  </button>
                  <div className="flex-1 bg-[#F2F2F2] rounded-full h-9 px-4 flex items-center justify-start text-[13px] text-[#888888]">
                    메시지를 입력하세요..
                  </div>
                  <button className="text-[#FEE500] bg-[#3C1E1E] w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ transform: 'translateX(-1px) translateY(1px)' }}>
                        <line x1="22" y1="2" x2="11" y2="13"></line>
                        <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                    </svg>
                  </button>
                </div>
                
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ChatSimulationSection;
