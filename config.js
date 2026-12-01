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
    invitePhoto: "images/anh TH.jpg",
    // Logo trường UTH (đã xóa nền đen)
    uthLogo: "images/uth-logo.png",
    // Ảnh chân dung của Hiền ở mục "01 / NHÂN VẬT CHÍNH"
    avatarPhoto: "images/anh TH.jpg"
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
      coverBubbleHtml: "Sau hành trình thanh xuân tại UTH (2023 – 2026), cuối cùng <strong>Hiền cũng sắp chính thức tốt nghiệp rồi!</strong><br>Hiền có gửi riêng cho bạn một tấm thiệp nho nhỏ bên trong, bấm mở ra xem nhé 💙",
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
    contactNote: "Nếu cần chỉ đường khi đến sân trường, đừng ngại gọi hoặc nhắn cho Hiền nhé!"
  },

  // Các giai đoạn trong Album ảnh
  GALLERY_STAGES: [
    { id: "all", label: "Tất cả khoảnh khắc", subtitle: "Trọn vẹn hành trình thanh xuân" },
    { id: "pre", label: "Pre-Graduation", subtitle: "Những khung hình trước ngày lễ lớn" },
    { id: "campus", label: "Ngày đi học", subtitle: "Giảng đường, thư viện & góc sân UTH" },
    { id: "memories", label: "Kỷ niệm thanh xuân", subtitle: "Bạn bè, đồ án & những ngày đáng nhớ" },
    { id: "graduation", label: "Lễ tốt nghiệp", subtitle: "Khoảnh khắc chạm tay vào tấm bằng cử nhân" }
  ],

  /**
   * DANH SÁCH ẢNH — Có thể thêm bao nhiêu ảnh tùy thích!
   * Cách thêm ảnh thật:
   * 1. Bỏ file ảnh vào thư mục `images/` (ví dụ: `images/pre-01.jpg`).
   * 2. Điền đường dẫn vào trường `src`, ví dụ: src: "images/pre-01.jpg".
   * Nếu `src` để trống "", website sẽ hiển thị thẻ khung ảnh mẫu nghệ thuật.
   */
  PHOTOS: [
    // --- GIAI ĐOẠN 1: PRE-GRADUATION ---
    {
      id: "pre-1",
      stage: "pre",
      src: "",
      title: "Nắng nhẹ sân trường",
      caption: "Buổi chụp Pre-Graduation đầu tiên dưới nắng chiều xanh trong.",
      date: "Tháng 11, 2026",
      aspect: "portrait",
      palette: "sky"
    },
    {
      id: "pre-2",
      stage: "pre",
      src: "",
      title: "Áo dài & hoa hướng dương",
      caption: "Gói ghém chút nắng vàng của tuổi 21 trước ngày tốt nghiệp.",
      date: "Tháng 11, 2026",
      aspect: "square",
      palette: "butter"
    },
    {
      id: "pre-3",
      stage: "pre",
      src: "",
      title: "Hành lang quen thuộc",
      caption: "Nơi lưu giữ biết bao bước chân vội vã mỗi sáng lên lớp.",
      date: "Tháng 11, 2026",
      aspect: "landscape",
      palette: "mist"
    },
    {
      id: "pre-4",
      stage: "pre",
      src: "",
      title: "Nụ cười tuổi 21",
      caption: "Cảm ơn bản thân vì đã luôn cố gắng và không bỏ cuộc.",
      date: "Tháng 12, 2026",
      aspect: "portrait",
      palette: "cream"
    },

    // --- GIAI ĐOẠN 2: NGÀY ĐI HỌC ---
    {
      id: "campus-1",
      stage: "campus",
      src: "",
      title: "Những ngày đầu ở UTH",
      caption: "Tân sinh viên ngành Hệ thống thông tin quản lý đầy bỡ ngỡ.",
      date: "Năm nhất · 2023",
      aspect: "landscape",
      palette: "sky"
    },
    {
      id: "campus-2",
      stage: "campus",
      src: "",
      title: "Góc giảng đường CS1",
      caption: "Những tiết học chuyên ngành, slide bài giảng và ly trà sữa giờ giải lao.",
      date: "Năm hai · 2024",
      aspect: "square",
      palette: "butter"
    },
    {
      id: "campus-3",
      stage: "campus",
      src: "",
      title: "Chạy deadline cùng nhau",
      caption: "Thức khuya vẽ sơ đồ hệ thống, phân tích dữ liệu và sửa báo cáo.",
      date: "Năm ba · 2025",
      aspect: "portrait",
      palette: "mist"
    },
    {
      id: "campus-4",
      stage: "campus",
      src: "",
      title: "Chiều tan học Bình Thạnh",
      caption: "Bầu trời xanh ngát nhìn từ sân trường Cơ sở 1.",
      date: "Năm cuối · 2026",
      aspect: "landscape",
      palette: "sky"
    },

    // --- GIAI ĐOẠN 3: KỶ NIỆM THANH XUÂN ---
    {
      id: "mem-1",
      stage: "memories",
      src: "",
      title: "Hội bạn thân đại học",
      caption: "Đi học có nhau, đi ăn có nhau, cả thanh xuân rực rỡ hơn nhờ mọi người.",
      date: "2024 – 2026",
      aspect: "square",
      palette: "butter"
    },
    {
      id: "mem-2",
      stage: "memories",
      src: "",
      title: "Ngày bảo vệ khóa luận",
      caption: "Khoảnh khắc thở phào nhẹ nhõm sau bao tháng ngày miệt mài.",
      date: "Tháng 10, 2026",
      aspect: "portrait",
      palette: "cream"
    },
    {
      id: "mem-3",
      stage: "memories",
      src: "",
      title: "Chuyến đi thanh xuân",
      caption: "Những ngày nạp lại năng lượng trước khi bước vào chặng đường mới.",
      date: "Mùa hè · 2025",
      aspect: "landscape",
      palette: "mist"
    },
    {
      id: "mem-4",
      stage: "memories",
      src: "",
      title: "Bó hoa nhỏ & lời động viên",
      caption: "Cảm ơn gia đình và bạn bè đã luôn ở bên ủng hộ Hiền.",
      date: "Tháng 11, 2026",
      aspect: "square",
      palette: "sky"
    },

    // --- GIAI ĐOẠN 4: LỄ TỐT NGHIỆP ---
    {
      id: "grad-1",
      stage: "graduation",
      src: "",
      title: "Khoác lên lễ phục Cử nhân",
      caption: "Sẵn sàng cho khoảnh khắc đẹp nhất ngày 27/12/2026.",
      date: "27/12/2026",
      aspect: "portrait",
      palette: "sky"
    },
    {
      id: "grad-2",
      stage: "graduation",
      src: "",
      title: "Tung mũ dưới bầu trời UTH",
      caption: "Hẹn lưu lại tấm hình thật đẹp cùng bạn tại Sân trường CS1!",
      date: "27/12/2026",
      aspect: "landscape",
      palette: "butter"
    },
    {
      id: "grad-3",
      stage: "graduation",
      src: "",
      title: "Khép lại một chương đẹp",
      caption: "Chính thức trở thành Cử nhân Hệ thống thông tin quản lý.",
      date: "27/12/2026",
      aspect: "square",
      palette: "cream"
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
