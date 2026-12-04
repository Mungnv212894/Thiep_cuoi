/* =====================================================================
   CẤU HÌNH THIỆP CƯỚI — chỉ cần sửa file này
   (Hướng dẫn chi tiết: mở huong-dan.html)

   Các giá trị trong ngoặc tròn, ví dụ "(Họ tên bố chú rể)", là CHỖ TRỐNG
   cần điền thông tin thật trước khi gửi thiệp.
   ===================================================================== */
window.WEDDING = {
  /* ---------- Cô dâu & chú rể ---------- */
  groom: { name: "Mừng", fullName: "Nguyễn Văn Mừng", role: "Trưởng nam" },
  bride: { name: "Thu",  fullName: "Nguyễn Thị Thu",  role: "Quý nữ" },
  monogram: "T & M",           // chữ trên con dấu sáp ở phong bì

  /* Thứ tự hiển thị tên: "bride-first" (Thu & Mừng) hoặc "groom-first" (Mừng & Thu). */
  nameOrder: "bride-first",
  /* Bố mẹ bên nào đứng trước ở phần báo hỷ: "groom-first" (nhà trai) hoặc "bride-first" (nhà gái).
     Thiệp nhà nào thì bố mẹ nhà đó lên trước: thiệp mặc định & họ hàng là thiệp nhà trai,
     thiệp nhagai tự đổi sang "bride-first" (xem groups bên dưới). */
  familyOrder: "groom-first",

  /* ---------- Gia đình hai bên ---------- */
  families: {
    groom: {
      label: "Nhà trai",
      father: "Nguyễn Tất Thành",
      mother: "Lê Thị Chính",
      address: "Nhà số 7, Xóm Đình, Thôn Trường Xuân, Xã Dân Hòa, Thành phố Hà Nội"
    },
    bride: {
      label: "Nhà gái",
      father: "Nguyễn Huy Sử",
      mother: "Lưu Thúy Yên",
      address: "Số nhà 3 Ngõ 2 Đường Đầm, Xóm Trại Thượng, Thôn Xuyên Dương, Xã Dân Hòa, Huyện Thanh Oai, Thành phố Hà Nội"
    }
  },

  /* ---------- Hôn lễ ----------
     datetime: năm-tháng-ngàyTgiờ:phút:giây+07:00
     lunar: để trống "" thì thiệp tự tính ngày âm lịch */
  ceremony: {
    title: "Hôn lễ được cử hành tại",
    place: "Tư gia nhà trai",
    datetime: "2026-12-27T13:00:00+07:00",
    lunar: ""
  },

  /* =====================================================================
     BA LOẠI THIỆP — cùng một trang, khác nhau ở tham số "nhom" trên link:
       (không có nhom)  → Bạn bè chú rể: tiệc 16:00 thứ Bảy 26/12 tại nhà trai
       &nhom=giadinh    → Họ hàng, khách nhà trai: cỗ 09:00 Chủ nhật 27/12 tại nhà trai
       &nhom=nhagai     → Khách nhà gái: tiệc 09:00 Chủ nhật 27/12 tại nhà gái
     Tạo link nhanh: trang tao-link.html, mục "Loại thiệp".
     ===================================================================== */

  /* ---------- Thiệp mặc định: bạn bè chú rể ---------- */
  defaultLabel: "Bạn bè chú rể",          // tên loại thiệp này ở trang tạo link
  party: {
    datetime: "2026-12-26T16:00:00+07:00",   // 16:00 thứ Bảy, hôm trước ngày cưới
    lunar: "",
    label: "Nhà trai",
    tag: "Tiệc chung vui · Hôn lễ",          // nhãn đỏ trên thẻ địa điểm
    placeName: "Tư gia nhà trai",
    address: "Nhà số 7, Xóm Đình, Thôn Trường Xuân, Xã Dân Hòa, Hà Nội",
    // Link chỉ đường (mở Google Maps). Để trống "" sẽ tự tạo từ địa chỉ.
    mapLink: "",
    // Từ khoá hoặc toạ độ "vĩ độ,kinh độ" để nhúng bản đồ. Để trống sẽ dùng địa chỉ.
    mapQuery: "",
    durationHours: 5        // dùng cho nút "Thêm vào lịch"
  },
  // Địa điểm khác: hiện thêm thẻ địa chỉ + nút Chỉ đường riêng. [] nếu chỉ muốn một địa điểm.
  otherPlaces: [
    {
      label: "Nhà gái",
      tag: "Nhà gái",
      placeName: "Tư gia nhà gái",
      address: "Số 3 Đường Đầm, Xóm Trại Thượng, Xã Dân Hòa, Hà Nội",
      mapLink: "https://goo.gl/maps/63Kegr2tXWkMHaD97",
      mapQuery: "20.802778,105.742075"
    }
  ],
  // Lịch trình (icon: welcome, toast, rings, car, heart)
  schedule: [
    { time: "16:00", day: "Thứ Bảy 26/12",  title: "Tiệc chung vui cùng bạn bè", icon: "toast" },
    { time: "13:00", day: "Chủ nhật 27/12", title: "Hôn lễ",                     icon: "rings" }
  ],

  /* ---------- Các loại thiệp khác ----------
     Chỉ ghi những gì khác thiệp mặc định; party ghi đè từng khoá, otherPlaces/schedule thay cả danh sách. */
  groups: {
    giadinh: {
      label: "Họ hàng & khách nhà trai",
      party: { datetime: "2026-12-27T09:00:00+07:00", tag: "Cỗ cưới · Hôn lễ", durationHours: 6 },
      schedule: [
        { time: "09:00", day: "Chủ nhật 27/12", title: "Đón khách & khai tiệc", icon: "toast" },
        { time: "13:00", day: "Chủ nhật 27/12", title: "Hôn lễ",                icon: "rings" }
      ]
    },
    nhagai: {
      label: "Khách nhà gái",
      familyOrder: "bride-first",          // thiệp nhà gái: bố mẹ nhà gái lên trước
      party: {
        datetime: "2026-12-27T09:00:00+07:00", durationHours: 6,
        label: "Nhà gái", tag: "Tiệc cưới",
        placeName: "Tư gia nhà gái",
        address: "Số 3 Đường Đầm, Xóm Trại Thượng, Xã Dân Hòa, Hà Nội",
        mapLink: "https://goo.gl/maps/63Kegr2tXWkMHaD97",
        mapQuery: "20.802778,105.742075"
      },
      otherPlaces: [
        { label: "Nhà trai", tag: "Hôn lễ", placeName: "Tư gia nhà trai",
          address: "Nhà số 7, Xóm Đình, Thôn Trường Xuân, Xã Dân Hòa, Hà Nội", mapLink: "", mapQuery: "" }
      ],
      schedule: [
        { time: "09:00", day: "Chủ nhật 27/12", title: "Đón khách & khai tiệc", icon: "toast" },
        { time: "13:00", day: "Chủ nhật 27/12", title: "Lễ rước dâu · Hôn lễ",  icon: "rings" }
      ]
    },
    ban: { label: "Bạn bè chú rể (giống link mặc định)", hidden: true }   // link cũ có &nhom=ban vẫn đúng
  },

  /* ---------- Lời ngỏ / trích dẫn ---------- */
  quote: {
    text: "Yêu nhau không phải là nhìn nhau, mà là cùng nhau nhìn về một hướng.",
    author: "Antoine de Saint-Exupéry"
  },
  story: "Từ những ngày thanh xuân rực rỡ, chúng mình đã tìm thấy nhau giữa muôn vàn người. Và hôm nay, chúng mình muốn được cùng nhau viết tiếp câu chuyện ấy — trước sự chứng kiến của những người thân yêu nhất.",

  /* ---------- Ảnh ----------
     Ảnh lớn đặt trong assets/photos, ảnh nhỏ (cùng tên) trong assets/thumbs.
     Chỉ cần ghi tên file. */
  photos: {
    heroDesktop: "05.jpg",       // ảnh bìa trên máy tính
    heroMobile:  "05.jpg",       // ảnh bìa trên điện thoại (nên ảnh dọc)
    invitation:  "20.jpg",       // ảnh trong khung vòm ở phần báo hỷ
    polaroid:    "11.jpg",       // ảnh polaroid cạnh đĩa nhạc
    countdown:   "10.jpg",       // nền phần đếm ngược
    footer:      "21.jpg",       // nền phần cảm ơn cuối trang
    // Trình chiếu điện ảnh (slow-motion) — nên dùng ảnh ngang
    cinema: ["03.jpg", "14.jpg", "16.jpg", "18.jpg", "01.jpg"],
    cinemaCaptions: ["Ngày đầu tiên", "Cùng nhau bước tiếp", "Lời hứa", "Mãi bên nhau", "Trăm năm hạnh phúc"],
    // Cuốn album lật trang 3D — nên chọn 8–14 ảnh dọc
    book: ["04.jpg","06.jpg","07.jpg","05.jpg","09.jpg","11.jpg","13.jpg","17.jpg","15.jpg","10.jpg","19.jpg","22.jpg"],
    bookCaptions: ["Nàng thơ", "Khoảnh khắc", "Lời hứa", "Tay trong tay", "Bế em lên", "Thì thầm",
                   "Nâng ly", "Nụ cười", "Ngày nắng", "Hạnh phúc", "Áo đỏ", "Nhà có hỷ"],
    // Album ảnh (hiển thị theo thứ tự)
    album: [
      "06.jpg","04.jpg","01.jpg","07.jpg","05.jpg","08.jpg","03.jpg","02.jpg",
      "09.jpg","10.jpg","11.jpg","12.jpg","13.jpg","14.jpg","15.jpg","16.jpg",
      "17.jpg","18.jpg","19.jpg","20.jpg","21.jpg","22.jpg"
    ],
    // Vùng khuôn mặt của từng ảnh, tính theo % (0 = mép trên/trái):
    //   [đỉnh đầu, cằm]            ví dụ [13, 27]
    //   [đỉnh đầu, cằm, tâm ngang] ví dụ [12, 32, 45], hữu ích cho ảnh ngang
    // Mọi khung phải cắt ảnh (bìa, khung vòm, polaroid, sách, nền) tự căn để giữ trọn vùng này.
    // Ảnh không khai báo dùng mặc định [15, 35].
    focus: {
      "01.jpg": [2, 22, 42],  "02.jpg": [39, 51, 47], "03.jpg": [12, 32, 50], "04.jpg": [13, 27, 45],
      "05.jpg": [20, 33, 47], "06.jpg": [12, 32, 52], "07.jpg": [0, 28, 45],  "08.jpg": [12, 30, 52],
      "09.jpg": [18, 34, 52], "10.jpg": [16, 35, 50], "11.jpg": [17, 34, 55], "12.jpg": [28, 40, 45],
      "13.jpg": [9, 28, 45],  "14.jpg": [30, 46, 57], "15.jpg": [26, 39, 50], "16.jpg": [14, 40, 52],
      "17.jpg": [12, 33, 52], "18.jpg": [15, 40, 45], "19.jpg": [8, 26, 45],  "20.jpg": [21, 34, 52],
      "21.jpg": [22, 34, 61], "22.jpg": [4, 30, 47]
    }
  },

  /* ---------- Nhạc nền ----------
     Thứ tự ưu tiên: youtube → src → preset.
       youtube: dán link video YouTube, thiệp phát tiếng từ YouTube (không cần tải file,
                không đưa file nhạc lên GitHub). Nhớ sửa title/artist cho đúng bài.
       src:     file mp3 trong assets/music (chỉ dùng file bạn có quyền sử dụng).
       preset:  nhạc tự tạo khi hai mục trên để trống hoặc bị lỗi:
                "canon" → Canon in D (Pachelbel) cho piano · "musicbox" → hộp nhạc */
  music: {
    youtube: "https://www.youtube.com/watch?v=06-XXOTP3Gc",   // Beautiful In White - Shane Filan (Official Video)
    src: "",                    // ví dụ: "assets/music/song.mp3"
    preset: "canon",            // dự phòng khi YouTube không phát được
    autoplay: true,             // thử tự phát khi mở trang (trình duyệt chặn thì phát ở lần chạm đầu)
    title: "Beautiful In White",
    artist: "Shane Filan"
  },

  /* ---------- Hộp quà mừng ----------
     Đang TẮT (không hiển thị số tài khoản). Muốn bật lại: xem huong-dan.html mục 5. */
  gift: { enabled: false, accounts: [] },

  /* ---------- Xác nhận tham dự & lời chúc ----------
     Lưu vào Google Sheet của bạn qua Google Apps Script (miễn phí, không cần máy chủ).
     Cài đặt: làm theo phần đầu file google-apps-script/Code.gs (khoảng 5 phút),
     rồi dán "URL ứng dụng web" (https://script.google.com/macros/s/…/exec) vào endpoint.
     Để trống endpoint → phần này tự ẩn khỏi thiệp. */
  guestbook: {
    endpoint: "",
    rsvp: true,                 // form "Xác nhận tham dự"
    wishes: true                // form gửi lời chúc + bức tường lời chúc
  },

  /* ---------- Lời cuối ---------- */
  thanks: "Sự hiện diện của quý khách là niềm vinh hạnh của gia đình chúng tôi!",

  /* ---------- Khác ---------- */
  defaultGuest: "Quý khách",    // khi link không có ?to=
  petals: true,                 // hiệu ứng cánh hoa rơi
  effects: {
    hearts: true,               // chạm vào chỗ trống → tim bay lên
    sparkle: true,              // vệt lấp lánh theo chuột (máy tính)
    progress: true              // thanh vàng báo vị trí cuộn trang
  }
};
