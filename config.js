/**
 * CẤU HÌNH WEBSITE THIỆP MỜI TỐT NGHIỆP — TRẦN THỊ THU HIỀN
 * -----------------------------------------------------------
 * Bạn có thể dễ dàng chỉnh sửa thông tin, thêm hàng chục ảnh vào danh sách PHOTOS,
 * hoặc dán link Google Apps Script vào API_URL để lưu lời chúc của tất cả khách mời.
 */
window.GRAD_CONFIG = {
  // Dán Web App URL từ Google Apps Script (xem hướng dẫn trong README_VI.txt).
  // Nếu để trống, lời chúc sẽ lưu tạm trên trình duyệt của người xem.
  API_URL: "https://script.google.com/macros/s/AKfycbxaklDhuUk9EQEW9U2B9BGt_zoaSLQXkz_oWZkGrBLvBzkTVIDXFNLydoAj368-2ObLuQ/exec",

  // Ảnh lồng vào thiệp mời, ảnh đại diện & logo trường UTH
  // Cách dùng: chép ảnh vào thư mục `images/` rồi điền tên file vào đây!
  MEDIA: {
    // Ảnh của Hiền đặt trong khung tròn ánh kim trên mặt trái thiệp mời
    invitePhoto: "images/thiep-moi.jpg",
    // Logo trường UTH (đã xóa nền đen)
    uthLogo: "images/uth-logo.png",
    // Ảnh chân dung của Hiền ở mục "01 / NHÂN VẬT CHÍNH"
    avatarPhoto: "images/anh TH.jpg"
  },

  // Nhà tài trợ kim cương (Gia đình của Hiền)
  SPONSOR: {
    badge: "💎 NHÀ TÀI TRỢ KIM CƯƠNG",
    kicker: "DIAMOND SPONSOR · ĐỘC QUYỀN 2023 – 2026",
    title: "Gia Đình Thân Yêu",
    photo: "images/Gia đình.jpg",
    message: "Cảm ơn Ba, Mẹ, Chị Hai, hai em gái và gia đình mình — những nhà tài trợ kim cương chưa bao giờ cạn vốn yêu thương, đã luôn đồng hành, tiếp sức và là điểm tựa vững chắc nhất để Con đi đến được hành trình này! Là Người mà tin con nhất ngay cả khi con không tin vào chính bản thân mình 💛",
    tags: [
      "💎 Tài trợ 100% yêu thương",
      "🌻 Tiếp sức mọi chặng đường",
      "♾️ Hợp đồng trọn đời"
    ],
    // Ảnh riêng các thành viên
    members: [
      {
        name: "Ba Mẹ",
        role: "Nhà tài trợ chính, người luôn vất vả ở phía sau để tiếp bước cho con.",
        icon: "💛",
        palette: "butter",
        src: "images/ba me.jpg"
      },
      {
        name: "Chị Hai",
        role: "Người luôn ở đó, lắng nghe và động viên tinh thần cho Em.",
        icon: "🌸",
        palette: "blush",
        src: "images/Chị hai.jpg",
        imgStyle: "object-position: 45% 86%; transform: scale(2.15); transform-origin: 45% 76%;"
      },
      {
        name: "Bé Quyên",
        role: "Nhỏ tuổi hơn nhưng mà cũng trưởng thành rồi, luôn dành cho Chị những điều nhẹ nhàng nhất.",
        icon: "💙",
        palette: "sky",
        src: "images/Em Quyên.jpg"
      },
      {
        name: "Bé Út",
        role: "Điệu nhất nhà mà cũng hay hỏi chị sao rồi.",
        icon: "🌿",
        palette: "mint",
        src: "images/em duyen.jpg",
        imgStyle: "object-position: 42% 80%; transform: scale(1.48); transform-origin: 42% 65%;"
      }
    ]
  },

  // Thông tin Cử nhân
  GRADUATE: {
    fullName: "Trần Thị Thu Hiền",
    shortName: "Thu Hiền",
    callName: "Hiền",
    dob: "11/05/2005",
    major: "Hệ thống thông tin quản lý",
    majorEn: "Management Information Systems",
    university: "Trường Đại học Giao thông vận tải TP. Hồ Chí Minh (UTH)",
    universityShort: "Đại học Giao thông vận tải TP.HCM (UTH)",
    year: "2026"
  },

  // Các phiên bản xưng hô riêng biệt (dùng 1 file index.html duy nhất qua ?type=banbe | anh | chi | em | giadinh)
  VERSIONS: {
    banbe: {
      label: "Bạn bè",
      defaultGuest: "Người bạn thân mến",
      notiPill: "TING TING · BẠN CÓ 1 LÁ THƯ MỚI 💌",
      coverDear: "Xin chào,",
      coverBubbleTitle: "🌻 Tin vui nhỏ từ Thu Hiền nè!",
      coverBubbleHtml: "Sau hành trình học tập tại UTH, cuối cùng <strong>Thu Hiền cũng sắp chính thức tốt nghiệp rồi!</strong><br>Thu Hiền có gửi riêng cho bạn một tấm thiệp nho nhỏ bên trong, bấm mở ra xem nhé 💙",
      coverBtnText: "Mở thư từ Hiền",
      heroSubtitleHtml: "Một hành trình thanh xuân khép lại thật đẹp, mở ra chương mới đầy rực rỡ.<br>Hiền thật sự hạnh phúc khi được chia sẻ khoảnh khắc này cùng bạn.",
      closingDefaultGuest: "bạn",
      closingLine2: "đã là một phần thanh xuân của Hiền.",
      closingSign: "With love, Thu Hiền",
      plaqueClosing: "Sự hiện diện của bạn là niềm hạnh phúc của Hiền",
      defaultRelation: "Bạn đại học"
    },
    anh: {
      label: "Anh",
      defaultGuest: "Anh thân mến",
      notiPill: "💌 LỜI MỜI NHỎ TỪ EM THU HIỀN",
      coverDear: "Em thân gửi,",
      coverBubbleTitle: "✨ Tin vui nhỏ từ em Hiền ạ!",
      coverBubbleHtml: "Sau hành trình học tập tại UTH (2023 – 2026), cuối cùng <strong>em cũng sắp chính thức tốt nghiệp rồi ạ!</strong><br>Em có chuẩn bị riêng một tấm thiệp nhỏ gửi tặng, mời anh mở ra xem nhé 💙",
      coverBtnText: "Mở thiệp từ em Hiền",
      heroSubtitleHtml: "Một hành trình thanh xuân khép lại thật đẹp, mở ra chương mới đầy rực rỡ.<br>Em thật sự rất vui và trân trọng nếu có sự hiện diện của anh trong ngày đặc biệt này.",
      closingDefaultGuest: "anh",
      closingLine2: "đã luôn quan tâm và đồng hành cùng em.",
      closingSign: "Trân trọng, em Thu Hiền",
      plaqueClosing: "Sự hiện diện của anh là niềm vinh hạnh của em",
      defaultRelation: "Anh / Chị / Em"
    },
    chi: {
      label: "Chị",
      defaultGuest: "Chị thân mến",
      notiPill: "💌 LỜI MỜI NHỎ TỪ EM THU HIỀN",
      coverDear: "Em thân gửi,",
      coverBubbleTitle: "💐 Tin vui nhỏ từ em Hiền ạ!",
      coverBubbleHtml: "Sau hành trình học tập tại UTH (2023 – 2026), cuối cùng <strong>em cũng sắp chính thức tốt nghiệp rồi ạ!</strong><br>Em có chuẩn bị riêng một tấm thiệp nhỏ gửi tặng, mời chị mở ra xem nhé 💐",
      coverBtnText: "Mở thiệp từ em Hiền",
      heroSubtitleHtml: "Một hành trình thanh xuân khép lại thật đẹp, mở ra chương mới đầy rực rỡ.<br>Em thật sự rất vui và trân trọng nếu có sự hiện diện của chị trong ngày đặc biệt này.",
      closingDefaultGuest: "chị",
      closingLine2: "đã luôn yêu thương và đồng hành cùng em.",
      closingSign: "Thương gửi, em Thu Hiền",
      plaqueClosing: "Sự hiện diện của chị là niềm hạnh phúc của em",
      defaultRelation: "Anh / Chị / Em"
    },
    em: {
      label: "Em",
      defaultGuest: "Em thân mến",
      notiPill: "✨ TING TING · LÁ THƯ TỪ CHỊ THU HIỀN",
      coverDear: "Chị thân gửi,",
      coverBubbleTitle: "🌻 Tin vui nhỏ từ chị Hiền nè!",
      coverBubbleHtml: "Sau hành trình thanh xuân tại UTH (2023 – 2026), cuối cùng <strong>chị cũng sắp chính thức tốt nghiệp rồi!</strong><br>Chị có gửi riêng cho em một tấm thiệp nhỏ bên trong, bấm mở ra xem nha 💙",
      coverBtnText: "Mở thư từ chị Hiền",
      heroSubtitleHtml: "Một hành trình thanh xuân khép lại thật đẹp, mở ra chương mới đầy rực rỡ.<br>Chị rất vui nếu có em đến chung vui và chụp hình kỷ niệm cùng chị trong ngày đặc biệt này.",
      closingDefaultGuest: "em",
      closingLine2: "đã là một phần thật đẹp trong thanh xuân của chị.",
      closingSign: "Thương gửi, chị Thu Hiền",
      plaqueClosing: "Sự hiện diện của em là niềm vui lớn của chị",
      defaultRelation: "Anh / Chị / Em"
    },
    giadinh: {
      label: "Gia đình",
      defaultGuest: "Gia đình thân yêu",
      notiPill: "💛 LÁ THƯ NHỎ TỪ THU HIỀN",
      coverDear: "Con kính gửi,",
      coverBubbleTitle: "🌻 Gia đình ơi, con sắp tốt nghiệp rồi ạ!",
      coverBubbleHtml: "Sau chặng đường học tập tại UTH (2023 – 2026), nhờ có tình yêu thương và sự ủng hộ của gia đình, <strong>hôm nay con sắp chính thức trở thành Cử nhân rồi ạ!</strong><br>Con gửi riêng tấm thiệp nhỏ bên trong, mời cả nhà mở ra xem nhé 💛",
      coverBtnText: "Mở thiệp từ con",
      heroSubtitleHtml: "Cảm ơn gia đình đã luôn là điểm tựa vững chắc và yêu thương con trên suốt chặng đường đại học.<br>Sự hiện diện của người thân trong ngày tốt nghiệp là món quà quý giá nhất đối với con.",
      closingDefaultGuest: "gia đình",
      closingLine2: "đã luôn yêu thương và là điểm tựa của con.",
      closingSign: "Yêu thương thật nhiều, Thu Hiền",
      plaqueClosing: "Sự hiện diện của gia đình là món quà quý giá nhất",
      defaultRelation: "Gia đình"
    }
  },

  // Dấu ấn tại UTH (15/09/2023 – 26/09/2026)
  MILESTONES: [
    {
      icon: "🎓",
      badge: "15/09/2023 – 26/09/2026",
      title: "Cử nhân",
      desc: "Khép lại hành trình đại học ngành Hệ thống thông tin quản lý bằng sự cố gắng bền bỉ mỗi ngày."
    },
    {
      icon: "🌟",
      badge: "DẤU ẤN",
      title: "Khóa luận & Đồ án tâm huyết",
      desc: "Hoàn thành trọn vẹn chặng đường nghiên cứu, đồ án chuyên ngành cùng sự dẫn dắt của thầy cô UTH."
    },
    {
      icon: "💛",
      badge: "THANH XUÂN",
      title: "Những người bạn tuyệt vời",
      desc: "Vô số kỷ niệm giảng đường, những đêm chạy deadline và tình bạn đẹp dưới sân trường CS1."
    }
  ],

  // Thông tin buổi lễ
  EVENT: {
    dateISO: "2026-12-27T16:00:00+07:00",
    endDateISO: "2026-12-27T18:30:00+07:00",
    timeText: "16:00",
    dayOfWeek: "Chủ Nhật",
    dateText: "27/12/2026",
    dateLong: "27 tháng 12, 2026",
    venue: "Sân Trường – Cơ sở 1",
    venueDetail: "Trường Đại học Giao thông vận tải TP.HCM (UTH)",
    address: "Số 2 Võ Oanh, Phường 25, Quận Bình Thạnh, TP. Hồ Chí Minh",
    mapsUrl: "https://www.google.com/maps/place/University+of+Transport+HCMC/@10.8348884,106.6679192,12523m/data=!3m1!1e3!4m10!1m2!2m1!1zVHLGsOG7nW5nIMSQ4bqhaSBo4buNYyBHaWFvIHRow7RuZyB24bqtbiB04bqjaSBUUC5IQ00gQ8ahIHPhu58gMQ!3m6!1s0x3175293dceb22197:0x755bb0f39a48d4a6!8m2!3d10.8045178!4d106.7167175!15sCkBUcsaw4budbmcgxJDhuqFpIGjhu41jIEdpYW8gdGjDtG5nIHbhuq1uIHThuqNpIFRQLkhDTSBDxqEgc-G7nyAxWkIiQHRyxrDhu51uZyDEkeG6oWkgaOG7jWMgZ2lhbyB0aMO0bmcgduG6rW4gdOG6o2kgdHAgaGNtIGPGoSBz4bufIDGSAQdjb2xsZWdlmgFEQ2k5RFFVbFJRVU52WkVOb2RIbGpSamx2VDIxa1VsWllWbmRTZW1jeVkwWkZOV014WkZOamFURlRZMWRKTVZreVl4QULgAQD6AQQIABA7!16s%2Fm%2F02q2__2?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D",
    mapsEmbedUrl: "https://maps.google.com/maps?q=10.8045178,106.7167175&z=16&output=embed",
    dressCode: "Nhẹ nhàng, tươi sáng (Gợi ý: Xanh pastel, Kem, Trắng, Vàng nhạt)",
    contactName: "Thu Hiền",
    contactPhone: "0387835548",
    contactPhoneDisplay: "0387 835 548",
    zaloUrl: "https://zalo.me/0387835548",
    facebookUrl: "https://www.facebook.com/thuhien.11052005",
    contactNote: "Nếu cần chỉ đường khi đến sân trường, đừng ngại gọi hoặc nhắn cho Hiền nhé!"
  },

  // Các giai đoạn trong Album ảnh
  GALLERY_STAGES: [
    { id: "all", label: "Tất cả khoảnh khắc", subtitle: "Trọn vẹn hành trình thanh xuân tại UTH" },
    { id: "campus", label: "Ngày đi học", subtitle: "Giảng đường, học tập & dấu ấn sinh viên UTH" },
    { id: "club", label: "Vui chơi & CLB", subtitle: "Những hoạt động sôi nổi & khoảnh khắc tuổi trẻ" },
    { id: "friends", label: "Bạn bè & Kỷ niệm", subtitle: "Những người đồng hành làm thanh xuân rực rỡ hơn" },
    { id: "guest", label: "Ảnh từ khách mời", subtitle: "Khoảnh khắc chụp cùng Hiền do bạn bè gửi trực tiếp" }
  ],

  /**
   * DANH SÁCH ẢNH — Có thể thêm bao nhiêu ảnh tùy thích!
   * Cách thêm ảnh thật:
   * 1. Bỏ file ảnh vào thư mục `images/` (ví dụ: `images/ban-be-1.jpg`).
   * 2. Điền đường dẫn vào trường `src`, ví dụ: src: "images/ban-be-1.jpg".
   */
  PHOTOS: [
    // --- CHẶNG 1: NGÀY ĐI HỌC ---
    {
      id: "campus-1",
      stage: "campus",
      src: "images/ngay-di-hoc.jpg",
      title: "Những ngày trên giảng đường UTH",
      caption: "Hành trình học tập 15/09/2023 – 26/09/2026 ngành Hệ thống thông tin quản lý.",
      date: "2023 – 2026",
      aspect: "portrait",
      palette: "sky"
    },
    {
      id: "campus-2",
      stage: "campus",
      src: "images/anh TH.jpg",
      title: "Sinh viên Phú Yên tiêu biểu 2026",
      caption: "Một dấu mốc tự hào cho những nỗ lực học tập và rèn luyện tại UTH.",
      date: "Tháng 10, 2026",
      aspect: "portrait",
      palette: "butter"
    },

    // --- CHẶNG 2: VUI CHƠI & CLB ---
    {
      id: "club-1",
      stage: "club",
      src: "images/ky-niem-1.jpg",
      title: "Hoạt động & Câu lạc bộ",
      caption: "Những ngày năng nổ tham gia hoạt động, vừa học vừa chơi hết mình.",
      date: "2023 – 2026",
      aspect: "portrait",
      palette: "blush"
    },
    {
      id: "club-2",
      stage: "club",
      src: "images/pre-1.jpg",
      title: "Góc thanh xuân rực rỡ",
      caption: "Lưu lại những nụ cười và năng lượng tươi trẻ thời sinh viên.",
      date: "2024 – 2026",
      aspect: "portrait",
      palette: "sky"
    },

    // --- CHẶNG 3: BẠN BÈ & KỶ NIỆM ---
    {
      id: "friends-1",
      stage: "friends",
      src: "images/ky-niem-2.jpg",
      title: "Kỷ niệm cùng bạn bè 01",
      caption: "Cảm ơn những người bạn đã đồng hành và tạo nên một thanh xuân thật đẹp.",
      date: "2023 – 2026",
      aspect: "portrait",
      palette: "butter"
    },
    {
      id: "friends-2",
      stage: "friends",
      src: "images/ky-niem-3.jpg",
      title: "Kỷ niệm cùng bạn bè 02",
      caption: "Mỗi tấm ảnh là một mảnh ghép đáng quý trên chặng đường trưởng thành.",
      date: "2023 – 2026",
      aspect: "portrait",
      palette: "mint"
    },
    {
      id: "friends-3",
      stage: "friends",
      src: "images/le-tot-nghiep.jpg",
      title: "Lưu giữ thanh xuân",
      caption: "Khép lại quãng đời sinh viên đầy ắp tiếng cười bên nhau.",
      date: "2026",
      aspect: "portrait",
      palette: "sky"
    }
  ],

  // Một vài lời chúc mở màn (chỉ hiển thị khi sổ lưu niệm chưa có lời chúc nào)
  SAMPLE_WISHES: [
    {
      sender: "Bạn cùng lớp HTTTQL",
      relation: "Bạn đại học",
      attendance: "Chắc chắn đến chung vui",
      sticker: "🌻",
      wish: "Chúc mừng Thu Hiền chính thức tốt nghiệp nhé! Hành trình đồng hành cùng nhau ở UTH thật sự quá nhiều kỷ niệm đẹp. Chúc cậu bước sang chương mới luôn rực rỡ và thành công!",
      createdAt: "2026-11-28T09:30:00+07:00"
    },
    {
      sender: "Gia đình nhỏ",
      relation: "Gia đình",
      attendance: "Chắc chắn đến chung vui",
      sticker: "🎓",
      wish: "Tự hào về con gái rất nhiều! Chúc Hiền luôn mạnh khỏe, giữ vững nụ cười tươi và gặt hái thật nhiều thành công trên con đường phía trước.",
      createdAt: "2026-11-29T14:15:00+07:00"
    }
  ]
};
