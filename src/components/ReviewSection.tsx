import { useEffect, useRef, useState } from 'react';

const ReviewSection = () => {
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

  const reviews = [
    {
      name: "김*지",
      time: "2시간 전",
      tag: "휴대폰 결제",
      tagColor: "bg-blue-50 text-blue-600",
      content: "처음 이용해봤는데 친절하게 설명해주셔서 너무 좋았어요! 정책때문이 다른곳에서 다 거절당했는데 여기서 한방에 해결했습니다ㅠㅠ 진짜 급했는데 너무 감사해요!! 다른 분들도 고민말고 여기서 하세요 완전 추천템",
      delay: "100"
    },
    {
      name: "이*원",
      time: "4시간 전",
      tag: "콘텐츠 결제",
      tagColor: "bg-green-50 text-green-600",
      content: "3분 입금이라길래 반신반의했는데 진짜 2분 만에 들어온거 같아요ㅋㅋㅋ 수수료도 다른곳보다 저렴하고 상담원분이 하나하나 다 알려주셔서 편하게 진행했습니다. 재방문 의사 200% 입니다!!",
      delay: "200"
    },
    {
      name: "박*미",
      time: "5시간 전",
      tag: "신용카드 결제",
      tagColor: "bg-purple-50 text-purple-600",
      content: "한도 확인부터 입금까지 엄청 스무스하게 진행되었어요. 새벽에 연락드려 죄송했는데 엄청 친절하게 답장해주시고 진짜 감동받았습니다ㅠ 다음에도 급하게 돈 필요할때 무조건 여기 먼저 찾을게요!!",
      delay: "300"
    },
    {
      name: "최*현",
      time: "어제",
      tag: "휴대폰 결제",
      tagColor: "bg-blue-50 text-blue-600",
      content: "친구 추천으로 알게됐는데.. 다들 세모페이에서 하라는데 이유가 있었네요ㅋㅋ 그냥 연락하고 시키는대로만 하면 바로 돈 들어오니까 너무 신기ㅋㅋ 담에 또 드릴게요 사장님 번창하세요!👍",
      delay: "100"
    },
    {
      name: "유*영",
      time: "어제",
      tag: "정보이용료",
      tagColor: "bg-orange-50 text-orange-600",
      content: "미납 있어서 안될줄 알았는데 상담사님이 방법 찾아주셔서 무사히 받았습니다ㅠㅠ 진짜 여기저기 찔러보다가 마지막으로 연락한곳이었는데.. 진작 여기서 할걸 시간낭비만 했네요ㅠㅠ",
      delay: "200"
    },
    {
      name: "정*우",
      time: "2일 전",
      tag: "신용카드 결제",
      tagColor: "bg-purple-50 text-purple-600",
      content: "제가 좀 깐깐한 편이라 질문 많이했는데 귀찮은 내색 하나없이 다 대응해주셔서 믿음이 갔습니다. 약속한 금액 정확하게 들어왔고, 개인정보 바로 삭제해주신다고 하니 안심되네요^^",
      delay: "300"
    }
  ];

  return (
    <section id="reviews" ref={sectionRef} className="w-full py-16 md:py-24 bg-white relative overflow-hidden">
      
      {/* 장식용 배경 요소들 */}
      <div className="absolute top-20 right-[-10%] w-[300px] h-[300px] bg-[#FEE500] rounded-full blur-[80px] opacity-10 pointer-events-none"></div>
      <div className="absolute bottom-10 left-[-10%] w-[400px] h-[400px] bg-[#3C1E1E] rounded-full blur-[100px] opacity-5 pointer-events-none"></div>

      <div className="container max-w-6xl mx-auto px-5 md:px-8 relative z-10">
        
        {/* 헤더 */}
        <div className="text-center mb-16">
          <div className="unified-badge mb-4 mx-auto w-fit">
            <span className="live-dot"></span>
            <span>실시간 고객 후기 톡!</span>
          </div>
          <h2 className="text-[28px] md:text-[42px] font-[900] text-[#191919] leading-tight mb-4">
            먼저 이용하신 분들의<br />
            <span className="text-[#3C1E1E] shadow-[inset_0_-12px_0_var(--kakao-yellow)] px-1">100% 찐 후기</span>
          </h2>
          <p className="text-[16px] md:text-[17px] text-[#666666] leading-relaxed">
            세모페이는 조작된 리뷰를 사용하지 않습니다.<br className="md:hidden" />
            실제 고객님들의 소중한 경험담을 확인하세요.
          </p>

          {/* 5점 만점 별점 */}
          <div className="mt-6 flex flex-col items-center gap-2">
            <div className={`flex gap-1 star-rating-container ${isVisible ? 'animate' : ''}`}>
              {[1, 2, 3, 4, 5].map((star) => (
                <i key={star} className="fa-solid fa-star text-[24px] text-gray-300"></i>
              ))}
            </div>
            <div className={`text-[15px] font-bold text-[#3C1E1E] bg-[#FEE500] px-4 py-1.5 rounded-full shadow-sm mt-3 rating-badge transform transition-all duration-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
              평점 4.9 / 5.0 (리뷰 12,500+개)
            </div>
          </div>
        </div>

        {/* 리뷰 그리드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <div 
              key={idx} 
              className={`review-card bg-white p-7 rounded-2xl border border-gray-100 flex flex-col justify-between ${isVisible ? 'slide-up' : 'opacity-0 translate-y-8'}`} 
              style={{ transitionDelay: `${review.delay}ms` }}
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <span className={`text-[11px] font-bold px-2 py-1 rounded-md ${review.tagColor}`}>
                    {review.tag}
                  </span>
                  <div className="flex text-[#FEE500] text-[12px]">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </div>
                </div>
                <p className="text-[15px] text-[#555555] leading-relaxed mb-6 line-clamp-4">
                  "{review.content}"
                </p>
              </div>
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-[#888888] text-[14px]">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <div className="text-[14px] font-bold text-[#191919]">{review.name}</div>
                  <div className="text-[12px] text-[#888888]">{review.time}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 더 많은 후기 보기 버튼 */}
        <div className="mt-12 text-center">
          <button onClick={() => window.location.href = '#cta'} className="inline-flex items-center gap-2 bg-white border border-gray-200 text-[#555555] hover:text-[#3C1E1E] hover:border-[#3C1E1E] px-6 py-3 rounded-full text-[15px] font-bold transition-all shadow-sm group">
            더 많은 리얼 후기 보기
            <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
          </button>
        </div>

      </div>
    </section>
  );
};

export default ReviewSection;
