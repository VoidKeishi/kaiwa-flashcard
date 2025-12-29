import React, { useState, useMemo } from 'react';

// Flashcard data
const flashcards = [
  // ===== BÀI 16: 注文の間違いを言う - TỪ VỰNG =====
  { id: 1, lesson: 16, type: 'vocab', front: { kanji: '注文', reading: 'ちゅうもん' }, back: 'đặt hàng' },
  { id: 2, lesson: 16, type: 'vocab', front: { kanji: '間違い', reading: 'まちがい' }, back: 'sai sót' },
  { id: 3, lesson: 16, type: 'vocab', front: { kanji: '苦情', reading: 'くじょう' }, back: 'phàn nàn' },
  { id: 4, lesson: 16, type: 'vocab', front: { kanji: '確認', reading: 'かくにん' }, back: 'xác nhận' },
  { id: 5, lesson: 16, type: 'vocab', front: { kanji: '親睦会', reading: 'しんぼくかい' }, back: 'tiệc giao lưu' },
  { id: 6, lesson: 16, type: 'vocab', front: { kanji: '幹事', reading: 'かんじ' }, back: 'người tổ chức' },
  { id: 7, lesson: 16, type: 'vocab', front: { kanji: '居酒屋', reading: 'いざかや' }, back: 'quán nhậu' },
  { id: 8, lesson: 16, type: 'vocab', front: { kanji: '店員', reading: 'てんいん' }, back: 'nhân viên cửa hàng' },
  { id: 9, lesson: 16, type: 'vocab', front: { kanji: '済み', reading: 'すみ' }, back: 'đã xong' },
  { id: 10, lesson: 16, type: 'vocab', front: { kanji: '申し訳ない', reading: 'もうしわけない' }, back: 'xin lỗi (formal)' },

  // ===== BÀI 16 - MẪU CÂU =====
  { id: 11, lesson: 16, type: 'pattern', 
    front: '🎯 Phàn nàn: số lượng sai', 
    back: { 
      pattern: '～じゃなくて、～なんですけど…', 
      example: '三つ（みっつ）じゃなくて、四つ（よっつ）なんですけど…',
      meaning: 'Không phải ~, mà là ~...' 
    }
  },
  { id: 12, lesson: 16, type: 'pattern', 
    front: '🎯 Phàn nàn: món chưa đến', 
    back: { 
      pattern: '～がまだ来ていません', 
      example: 'ポテトフライがまだ来（き）ていません',
      meaning: '~ vẫn chưa đến' 
    }
  },
  { id: 13, lesson: 16, type: 'pattern', 
    front: '🎯 Yêu cầu giải quyết', 
    back: { 
      pattern: '～と困るので、何とかしてもらえませんか', 
      example: 'こまるので、なんとかしてもらえませんか',
      meaning: 'Nếu ~ thì khó khăn, có thể giải quyết được không?' 
    }
  },
  { id: 14, lesson: 16, type: 'pattern', 
    front: '🎯 Hỏi tình hình', 
    back: { 
      pattern: '～んですが、どうなっているんでしょうか', 
      example: 'まだなんですが、どうなっているんでしょうか',
      meaning: '~ nhưng tình hình thế nào rồi ạ?' 
    }
  },
  { id: 15, lesson: 16, type: 'pattern', 
    front: '🎯 Yêu cầu nhanh lên', 
    back: { 
      pattern: 'そろそろ～ので、早くお願いします', 
      example: 'そろそろ終（お）わらせたいので、早（はや）くお願（ねが）いします',
      meaning: 'Sắp ~ rồi nên làm nhanh giúp tôi' 
    }
  },

  // ===== BÀI 16 - RESPONSE =====
  { id: 16, lesson: 16, type: 'response', 
    front: { 
      situation: '😠 Nhân viên mang sai số lượng món',
      trigger: 'やきうどん みっつです (Yakiudon 3 cái)'
    }, 
    back: { 
      response: 'あれっ、おかしいなあ。ちょっと待（ま）って。あのう、やきうどんは三（みっ）つじゃなくて、四（よっ）つです。',
      meaning: 'Ơ, lạ nhỉ. Đợi chút. Ơ, yakiudon không phải 3 mà là 4 cái.'
    }
  },
  { id: 17, lesson: 16, type: 'response', 
    front: { 
      situation: '😠 Nhân viên nói đã mang rồi nhưng chưa có',
      trigger: 'こちらの ちゅうもんひょうでは「すみ」に なっているんですけど... (Theo phiếu order thì đã xong rồi...)'
    }, 
    back: { 
      response: 'ええ、そのほかにも まだ来（き）ていない りょうりが あります。',
      meaning: 'Vâng, ngoài ra còn có món khác cũng chưa đến.'
    }
  },

  // ===== BÀI 17: ごみの出し方を注意されて謝る - TỪ VỰNG =====
  { id: 18, lesson: 17, type: 'vocab', front: { kanji: '注意', reading: 'ちゅうい' }, back: 'nhắc nhở, chú ý' },
  { id: 19, lesson: 17, type: 'vocab', front: { kanji: '謝る', reading: 'あやまる' }, back: 'xin lỗi' },
  { id: 20, lesson: 17, type: 'vocab', front: { kanji: '分別', reading: 'ぶんべつ' }, back: 'phân loại (rác)' },
  { id: 21, lesson: 17, type: 'vocab', front: { kanji: '可燃ごみ', reading: 'かねんごみ' }, back: 'rác cháy được' },
  { id: 22, lesson: 17, type: 'vocab', front: { kanji: '不燃ごみ', reading: 'ふねんごみ' }, back: 'rác không cháy' },
  { id: 23, lesson: 17, type: 'vocab', front: { kanji: '資源ごみ', reading: 'しげんごみ' }, back: 'rác tái chế' },
  { id: 24, lesson: 17, type: 'vocab', front: { kanji: '粗大ごみ', reading: 'そだいごみ' }, back: 'rác cồng kềnh' },
  { id: 25, lesson: 17, type: 'vocab', front: { kanji: '回収日', reading: 'かいしゅうび' }, back: 'ngày thu gom' },
  { id: 26, lesson: 17, type: 'vocab', front: { kanji: '段ボール', reading: 'だんボール' }, back: 'thùng carton' },
  { id: 27, lesson: 17, type: 'vocab', front: { kanji: '迷惑', reading: 'めいわく' }, back: 'phiền phức' },
  { id: 28, lesson: 17, type: 'vocab', front: { kanji: '管理人', reading: 'かんりにん' }, back: 'quản lý tòa nhà' },
  { id: 29, lesson: 17, type: 'vocab', front: { kanji: '大家', reading: 'おおや' }, back: 'chủ nhà' },

  // ===== BÀI 17 - MẪU CÂU =====
  { id: 30, lesson: 17, type: 'pattern', 
    front: '🙏 Xin lỗi + hứa sửa', 
    back: { 
      pattern: 'すみませんでした。これから気をつけます。', 
      example: 'すみませんでした。これから気（き）をつけます。',
      meaning: 'Xin lỗi. Từ nay tôi sẽ chú ý.' 
    }
  },
  { id: 31, lesson: 17, type: 'pattern', 
    front: '🙏 Giải thích: không biết', 
    back: { 
      pattern: '～って知らなかったものですから', 
      example: 'しげんごみだって 知（し）らなかったものですから',
      meaning: 'Vì tôi không biết là ~...' 
    }
  },
  { id: 32, lesson: 17, type: 'pattern', 
    front: '🙏 Giải thích: cứ tưởng là', 
    back: { 
      pattern: '～とばかり思っていたものですから', 
      example: 'もえるごみだ とばかり 思（おも）っていたものですから',
      meaning: 'Vì tôi cứ tưởng là ~...' 
    }
  },
  { id: 33, lesson: 17, type: 'pattern', 
    front: '🙏 Giải thích: không hiểu rõ', 
    back: { 
      pattern: 'よく分からなかったものですから', 
      example: 'よく分（わ）からなかったものですから',
      meaning: 'Vì tôi không hiểu rõ...' 
    }
  },
  { id: 34, lesson: 17, type: 'pattern', 
    front: '🙏 Xin lỗi đã gây phiền', 
    back: { 
      pattern: 'ご迷惑をおかけしました', 
      example: 'ごめいわくを おかけしました',
      meaning: 'Tôi đã gây phiền cho bạn' 
    }
  },
  { id: 35, lesson: 17, type: 'pattern', 
    front: '🙏 Hứa sẽ làm đúng', 
    back: { 
      pattern: 'これから、必ず～ようにします', 
      example: 'これから、かならず ぶんべつするようにします',
      meaning: 'Từ nay, tôi nhất định sẽ ~' 
    }
  },

  // ===== BÀI 17 - RESPONSE =====
  { id: 36, lesson: 17, type: 'response', 
    front: { 
      situation: '😠 Hàng xóm nhắc: Carton là rác tái chế!',
      trigger: 'だんボールは しげんごみですよ。こまりますね。(Carton là rác tái chế đấy. Phiền quá.)'
    }, 
    back: { 
      response: 'えっ、すみません。だんボールは もえるごみだ とばかり思（おも）っていたものですから。すみませんでした。',
      meaning: 'Ơ, xin lỗi. Vì tôi cứ tưởng carton là rác cháy được. Xin lỗi ạ.'
    }
  },
  { id: 37, lesson: 17, type: 'response', 
    front: { 
      situation: '😠 Hàng xóm: Phân loại rác đàng hoàng đi!',
      trigger: 'ごみは ちゃんと ぶんべつして だしてくれないと こまるんですよねえ。(Không phân loại rác đàng hoàng thì khó lắm.)'
    }, 
    back: { 
      response: 'どうもすみません。この ちいきの ごみの ぶんべつについて よく分（わ）からなかったものですから。ごめいわくを おかけしました。',
      meaning: 'Xin lỗi nhiều. Vì tôi không hiểu rõ cách phân loại rác ở khu vực này. Đã gây phiền cho anh/chị.'
    }
  },
  { id: 38, lesson: 17, type: 'response', 
    front: { 
      situation: '😠 Hàng xóm: TV là rác cồng kềnh, không vứt được!',
      trigger: 'テレビは そだいごみに だせませんよ！(TV không vứt vào rác cồng kềnh được đâu!)'
    }, 
    back: { 
      response: 'えっ、すみません。そだいごみに だせるって 知（し）らなかったものですから。どうすれば いいですか。',
      meaning: 'Ơ, xin lỗi. Vì tôi không biết là không vứt được. Vậy phải làm sao ạ?'
    }
  },
  { id: 39, lesson: 17, type: 'response', 
    front: { 
      situation: '😠 Hàng xóm: Đêm khuya nghe nhạc to quá!',
      trigger: 'よる おそくまで おおきな おんがくが きこえて、うるさいんですけど。(Đêm khuya nghe nhạc to, ồn quá.)'
    }, 
    back: { 
      response: 'すみませんでした。よく分（わ）からなかったものですから。これから 気（き）をつけます。',
      meaning: 'Xin lỗi ạ. Vì tôi không để ý. Từ nay tôi sẽ chú ý.'
    }
  },

  // ===== BÀI 18: 交通事故の状況を説明する - TỪ VỰNG =====
  { id: 40, lesson: 18, type: 'vocab', front: { kanji: '交通事故', reading: 'こうつうじこ' }, back: 'tai nạn giao thông' },
  { id: 41, lesson: 18, type: 'vocab', front: { kanji: '状況', reading: 'じょうきょう' }, back: 'tình huống' },
  { id: 42, lesson: 18, type: 'vocab', front: { kanji: '説明', reading: 'せつめい' }, back: 'giải thích' },
  { id: 43, lesson: 18, type: 'vocab', front: { kanji: '自転車', reading: 'じてんしゃ' }, back: 'xe đạp' },
  { id: 44, lesson: 18, type: 'vocab', front: { kanji: '左側', reading: 'ひだりがわ' }, back: 'bên trái' },
  { id: 45, lesson: 18, type: 'vocab', front: { kanji: '右側', reading: 'みぎがわ' }, back: 'bên phải' },
  { id: 46, lesson: 18, type: 'vocab', front: { kanji: '渡る', reading: 'わたる' }, back: 'băng qua' },
  { id: 47, lesson: 18, type: 'vocab', front: { kanji: '倒れる', reading: 'たおれる' }, back: 'ngã, đổ' },
  { id: 48, lesson: 18, type: 'vocab', front: { kanji: '怪我', reading: 'けが' }, back: 'bị thương' },
  { id: 49, lesson: 18, type: 'vocab', front: { kanji: '警察', reading: 'けいさつ' }, back: 'cảnh sát (110)' },
  { id: 50, lesson: 18, type: 'vocab', front: { kanji: '救急車', reading: 'きゅうきゅうしゃ' }, back: 'xe cấp cứu (119)' },
  { id: 51, lesson: 18, type: 'vocab', front: { kanji: '目撃者', reading: 'もくげきしゃ' }, back: 'nhân chứng' },
  { id: 52, lesson: 18, type: 'vocab', front: { kanji: '幸い', reading: 'さいわい' }, back: 'may mắn' },
  { id: 53, lesson: 18, type: 'vocab', front: { kanji: '運転免許証', reading: 'うんてんめんきょしょう' }, back: 'bằng lái xe' },

  // ===== BÀI 18 - MẪU CÂU =====
  { id: 54, lesson: 18, type: 'pattern', 
    front: '🚗 Báo có tai nạn', 
    back: { 
      pattern: '～とぶつかってしまって', 
      example: 'くるまと ぶつかってしまって',
      meaning: 'Đã va chạm với ~' 
    }
  },
  { id: 55, lesson: 18, type: 'pattern', 
    front: '🚗 Mô tả: đang định làm gì thì...', 
    back: { 
      pattern: '～ようとしたとき、～てしまいました', 
      example: 'わたろうとしたとき、ぶつかってしまいました',
      meaning: 'Khi định ~ thì đã bị ~' 
    }
  },
  { id: 56, lesson: 18, type: 'pattern', 
    front: '🚗 Mô tả: đang làm gì thì...', 
    back: { 
      pattern: '～ていたら、～てしまいました', 
      example: 'はしっていたら、ぶつかってしまいました',
      meaning: 'Đang ~ thì đã bị ~' 
    }
  },
  { id: 57, lesson: 18, type: 'pattern', 
    front: '🚗 May mắn là...', 
    back: { 
      pattern: '幸いなことに、～', 
      example: 'さいわいなことに、けがは しませんでした',
      meaning: 'May mắn là ~' 
    }
  },
  { id: 58, lesson: 18, type: 'pattern', 
    front: '🚗 Đang chờ/làm gì đó', 
    back: { 
      pattern: '今～ているところです', 
      example: 'いま けいさつが くるのを 待（ま）っているところです',
      meaning: 'Bây giờ đang ~' 
    }
  },
  { id: 59, lesson: 18, type: 'pattern', 
    front: '🚗 Hứa sẽ liên lạc lại', 
    back: { 
      pattern: '～からまた連絡します', 
      example: 'びょういんから また れんらくします',
      meaning: 'Tôi sẽ liên lạc lại từ ~' 
    }
  },

  // ===== BÀI 18 - RESPONSE =====
  { id: 60, lesson: 18, type: 'response', 
    front: { 
      situation: '📞 Gọi điện báo trường: bị tai nạn',
      trigger: 'Bạn đang đi xe đạp đến trường thì va chạm với ô tô'
    }, 
    back: { 
      response: 'もしもし、たなかせんせいですか。ちゅうきゅうCクラスの [tên] ですが、じてんしゃで がっこうへ いく とちゅう、くるまと ぶつかってしまって。',
      meaning: 'Alo, thầy Tanaka ạ? Em là [tên] lớp Trung cấp C, trên đường đạp xe đến trường, em đã va chạm với ô tô.'
    }
  },
  { id: 61, lesson: 18, type: 'response', 
    front: { 
      situation: '📞 Thầy hỏi: Có bị thương không?',
      trigger: 'けがは ありませんか。(Có bị thương không?)'
    }, 
    back: { 
      response: 'あたまを うったようで、ふらふらしています。でも だいじょうぶです。じてんしゃは ハンドルが まがり、しゃりんが はずれました。',
      meaning: 'Có vẻ em bị đập đầu, đang choáng váng. Nhưng không sao. Xe đạp thì tay lái bị cong, bánh xe bị tuột.'
    }
  },
  { id: 62, lesson: 18, type: 'response', 
    front: { 
      situation: '📞 Thầy hỏi: Đã gọi cảnh sát chưa?',
      trigger: 'けいさつには でんわを しましたか。(Đã gọi cảnh sát chưa?)'
    }, 
    back: { 
      response: 'ええ、あいての ひとが でんわしてくれて、いま けいさつが くるのを 待（ま）っているところです。',
      meaning: 'Vâng, người kia đã gọi giúp, bây giờ em đang chờ cảnh sát đến.'
    }
  },
  { id: 63, lesson: 18, type: 'response', 
    front: { 
      situation: '📞 Thầy hỏi: Tai nạn xảy ra thế nào?',
      trigger: 'どうして ぶつかってしまったんですか。(Tai nạn xảy ra thế nào?)'
    }, 
    back: { 
      response: 'じてんしゃで ひだりがわを はしっていて、みちの みぎがわに わたろうとしたとき、うしろから きた くるまと ぶつかってしまいました。',
      meaning: 'Em đang đạp xe bên trái, khi định sang bên phải đường thì va chạm với xe ô tô từ phía sau.'
    }
  },
];

// Ruby text component for furigana
const Ruby = ({ kanji, reading }) => (
  <ruby className="text-3xl font-medium">
    {kanji}
    <rt className="text-sm text-gray-500">{reading}</rt>
  </ruby>
);

export default function KaiwaFlashcards() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [lessonFilter, setLessonFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [isShuffled, setIsShuffled] = useState(false);
  const [viewedCards, setViewedCards] = useState(new Set());

  // Filter cards
  const filteredCards = useMemo(() => {
    let cards = flashcards.filter(card => {
      const lessonMatch = lessonFilter === 'all' || card.lesson === parseInt(lessonFilter);
      const typeMatch = typeFilter === 'all' || card.type === typeFilter;
      return lessonMatch && typeMatch;
    });
    
    if (isShuffled) {
      cards = [...cards].sort(() => Math.random() - 0.5);
    }
    
    return cards;
  }, [lessonFilter, typeFilter, isShuffled]);

  const currentCard = filteredCards[currentIndex];

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    if (!isFlipped && currentCard) {
      setViewedCards(prev => new Set([...prev, currentCard.id]));
    }
  };

  const handleNext = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev + 1) % filteredCards.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setCurrentIndex((prev) => (prev - 1 + filteredCards.length) % filteredCards.length);
  };

  const handleShuffle = () => {
    setIsShuffled(!isShuffled);
    setCurrentIndex(0);
    setIsFlipped(false);
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setViewedCards(new Set());
  };

  // Reset index when filters change
  React.useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [lessonFilter, typeFilter]);

  const renderFront = () => {
    if (!currentCard) return null;

    if (currentCard.type === 'vocab') {
      return (
        <div className="flex flex-col items-center justify-center h-full">
          <Ruby kanji={currentCard.front.kanji} reading={currentCard.front.reading} />
          <div className="mt-4 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
            Từ vựng
          </div>
        </div>
      );
    }

    if (currentCard.type === 'pattern') {
      return (
        <div className="flex flex-col items-center justify-center h-full p-4">
          <div className="text-2xl font-medium text-center">{currentCard.front}</div>
          <div className="mt-4 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
            Mẫu câu
          </div>
        </div>
      );
    }

    if (currentCard.type === 'response') {
      return (
        <div className="flex flex-col items-center justify-center h-full p-4">
          <div className="text-lg font-medium text-center mb-4">{currentCard.front.situation}</div>
          <div className="bg-gray-100 p-3 rounded-lg text-center">
            <div className="text-base text-gray-700">{currentCard.front.trigger}</div>
          </div>
          <div className="mt-4 px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">
            Đáp lại
          </div>
        </div>
      );
    }
  };

  const renderBack = () => {
    if (!currentCard) return null;

    if (currentCard.type === 'vocab') {
      return (
        <div className="flex flex-col items-center justify-center h-full">
          <div className="text-3xl font-medium text-blue-600">{currentCard.back}</div>
        </div>
      );
    }

    if (currentCard.type === 'pattern') {
      return (
        <div className="flex flex-col items-center justify-center h-full p-4 space-y-3">
          <div className="text-xl font-medium text-green-700">{currentCard.back.pattern}</div>
          <div className="bg-green-50 p-3 rounded-lg">
            <div className="text-base text-gray-700">💬 {currentCard.back.example}</div>
          </div>
          <div className="text-base text-gray-600 italic">→ {currentCard.back.meaning}</div>
        </div>
      );
    }

    if (currentCard.type === 'response') {
      return (
        <div className="flex flex-col items-center justify-center h-full p-4 space-y-3">
          <div className="bg-orange-50 p-3 rounded-lg">
            <div className="text-base text-gray-800 leading-relaxed">{currentCard.back.response}</div>
          </div>
          <div className="text-sm text-gray-600 italic text-center">→ {currentCard.back.meaning}</div>
        </div>
      );
    }
  };

  const getTypeLabel = (type) => {
    switch(type) {
      case 'vocab': return 'Từ vựng';
      case 'pattern': return 'Mẫu câu';
      case 'response': return 'Đáp lại';
      default: return type;
    }
  };

  if (filteredCards.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-4 flex items-center justify-center">
        <div className="text-center text-gray-500">
          Không có card nào phù hợp với bộ lọc
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50 p-4">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-4">
          <h1 className="text-2xl font-bold text-gray-800">📚 Kaiwa Flashcards</h1>
          <p className="text-gray-500 text-sm">Bài 16, 17, 18</p>
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-4 flex-wrap justify-center">
          <select 
            value={lessonFilter} 
            onChange={(e) => setLessonFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border bg-white text-sm"
          >
            <option value="all">Tất cả bài</option>
            <option value="16">Bài 16</option>
            <option value="17">Bài 17</option>
            <option value="18">Bài 18</option>
          </select>
          
          <select 
            value={typeFilter} 
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 rounded-lg border bg-white text-sm"
          >
            <option value="all">Tất cả loại</option>
            <option value="vocab">Từ vựng</option>
            <option value="pattern">Mẫu câu</option>
            <option value="response">Đáp lại</option>
          </select>

          <button
            onClick={handleShuffle}
            className={`px-3 py-2 rounded-lg text-sm ${isShuffled ? 'bg-purple-500 text-white' : 'bg-white border'}`}
          >
            🔀 {isShuffled ? 'Đã trộn' : 'Trộn'}
          </button>
        </div>

        {/* Progress */}
        <div className="mb-4 text-center">
          <div className="text-sm text-gray-600">
            Card {currentIndex + 1} / {filteredCards.length}
            <span className="ml-2 text-green-600">
              ✓ Đã xem: {[...viewedCards].filter(id => filteredCards.some(c => c.id === id)).length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
            <div 
              className="bg-indigo-500 h-2 rounded-full transition-all"
              style={{ width: `${((currentIndex + 1) / filteredCards.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Lesson badge */}
        <div className="flex justify-center gap-2 mb-2">
          <span className={`px-2 py-1 rounded text-xs font-medium ${
            currentCard.lesson === 16 ? 'bg-blue-100 text-blue-800' :
            currentCard.lesson === 17 ? 'bg-green-100 text-green-800' :
            'bg-orange-100 text-orange-800'
          }`}>
            Bài {currentCard.lesson}
          </span>
          <span className="px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-700">
            {getTypeLabel(currentCard.type)}
          </span>
        </div>

        {/* Flashcard */}
        <div 
          onClick={handleFlip}
          className="relative w-full h-72 cursor-pointer perspective-1000"
        >
          <div className={`relative w-full h-full transition-transform duration-500 transform-style-preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
            {/* Front */}
            <div className={`absolute w-full h-full bg-white rounded-2xl shadow-lg p-6 backface-hidden ${isFlipped ? 'invisible' : ''}`}>
              {renderFront()}
            </div>
            
            {/* Back */}
            <div className={`absolute w-full h-full bg-white rounded-2xl shadow-lg p-6 backface-hidden rotate-y-180 ${!isFlipped ? 'invisible' : ''}`}>
              {renderBack()}
            </div>
          </div>
        </div>

        <div className="text-center text-gray-400 text-sm mt-2">
          👆 Nhấn để lật card
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={handlePrev}
            className="px-6 py-3 bg-white rounded-xl shadow hover:shadow-md transition font-medium"
          >
            ← Trước
          </button>
          <button
            onClick={handleReset}
            className="px-4 py-3 bg-gray-100 rounded-xl hover:bg-gray-200 transition"
          >
            🔄
          </button>
          <button
            onClick={handleNext}
            className="px-6 py-3 bg-indigo-500 text-white rounded-xl shadow hover:shadow-md transition font-medium"
          >
            Tiếp →
          </button>
        </div>

        {/* Quick stats */}
        <div className="mt-6 grid grid-cols-3 gap-2 text-center text-xs">
          <div className="bg-blue-50 p-2 rounded-lg">
            <div className="font-bold text-blue-700">Bài 16</div>
            <div className="text-gray-600">Phàn nàn</div>
          </div>
          <div className="bg-green-50 p-2 rounded-lg">
            <div className="font-bold text-green-700">Bài 17</div>
            <div className="text-gray-600">Xin lỗi</div>
          </div>
          <div className="bg-orange-50 p-2 rounded-lg">
            <div className="font-bold text-orange-700">Bài 18</div>
            <div className="text-gray-600">Tai nạn</div>
          </div>
        </div>
      </div>

      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}
