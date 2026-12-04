# 💌 Thiệp cưới online — Thu & Mừng

## 🔗 Link

| | Địa chỉ |
|---|---|
| 💌 **Thiệp cưới** (gửi cho khách) | **https://mungnv212894.github.io/Thiep_cuoi/** |
| ✉️ **Tạo link mời có tên khách** | https://mungnv212894.github.io/Thiep_cuoi/tao-link.html |
| 📖 Hướng dẫn sử dụng | https://mungnv212894.github.io/Thiep_cuoi/huong-dan.html |
| 💻 Mã nguồn (GitHub) | https://github.com/Mungnv212894/Thiep_cuoi |
| 🎵 Nhạc nền: Beautiful In White (Shane Filan) | https://www.youtube.com/watch?v=06-XXOTP3Gc |
| 📍 Hôn lễ & tiệc cưới: tư gia nhà trai | Nhà số 7, Xóm Đình, Thôn Trường Xuân, Xã Dân Hòa, Hà Nội |
| 📍 Tư gia nhà gái | https://goo.gl/maps/63Kegr2tXWkMHaD97 |

Link riêng cho từng khách có dạng `https://mungnv212894.github.io/Thiep_cuoi/?to=Tên khách`. Có **3 loại thiệp**, khác nhau ở tham số `nhom`:

| Loại thiệp | Link | Thiệp hiện |
|---|---|---|
| Bạn bè chú rể | https://mungnv212894.github.io/Thiep_cuoi/ | Tiệc **16:00 thứ Bảy 26/12** tại tư gia nhà trai |
| Họ hàng & khách nhà trai | https://mungnv212894.github.io/Thiep_cuoi/?nhom=giadinh | Cỗ **09:00 Chủ nhật 27/12** tại tư gia nhà trai |
| Khách nhà gái | https://mungnv212894.github.io/Thiep_cuoi/?nhom=nhagai | Tiệc **09:00 Chủ nhật 27/12** tại tư gia nhà gái |

Thêm tên khách: `…/?to=Tên khách` hoặc `…/?nhom=giadinh&to=Tên khách`. Trang **Tạo link mời** có mục **Loại thiệp** để chọn. Cách tạo nhanh nhất là dùng trang **Tạo link mời** ở bảng trên.

---

Thiệp cưới một trang, chạy trên GitHub Pages hoặc trên máy tính của bạn. Thiệp theo phong cách vintage xanh olive kết hợp đỏ Song Hỷ, với nhiều hiệu ứng chuyển động chậm (slow-motion). Có kèm trang tạo link mời và trang hướng dẫn ngay trong web.

- **Không cần cài thư viện.** Chỉ cần Python 3.8 trở lên.
- **Không có bước build.** Code chạy thẳng trên trình duyệt.
- **Chỉ có frontend, không có máy chủ riêng.** Thiệp chạy trên mọi hosting tĩnh (GitHub Pages). Xác nhận tham dự và lời chúc của khách được lưu vào **Google Sheet của bạn** (xem [mục 8b](#8b-xác-nhận-tham-dự--lời-chúc-google-sheet)); chưa cài thì phần đó tự ẩn.
- **Sửa nội dung trong một file duy nhất** là [`config.js`](config.js).

---

## Mục lục

1. [Tính năng](#1-tính-năng)
2. [Chạy thiệp](#2-chạy-thiệp)
3. [Mở trên điện thoại](#3-mở-trên-điện-thoại)
4. [Gửi thiệp cho khách](#4-gửi-thiệp-cho-khách)
5. [Sửa nội dung — `config.js`](#5-sửa-nội-dung--configjs)
6. [Ảnh](#6-ảnh)
7. [Nhạc nền](#7-nhạc-nền)
8. [Hiệu ứng](#8-hiệu-ứng)
   - [8b. Xác nhận tham dự & lời chúc (Google Sheet)](#8b-xác-nhận-tham-dự--lời-chúc-google-sheet)
9. [Cấu trúc dự án](#9-cấu-trúc-dự-án)
10. [Phát triển & mở rộng](#10-phát-triển--mở-rộng)
11. [Đưa thiệp lên Internet & sự cố thường gặp](#11-đưa-thiệp-lên-internet--sự-cố-thường-gặp)

---

## 1. Tính năng

Các phần của thiệp, theo thứ tự từ trên xuống:

| # | Phần | Mô tả |
|---|---|---|
| 1 | **Phong bì** | Khách chạm con dấu sáp đỏ để mở. Nắp phong bì lật chậm, lá thư rút ra ghi "Thân mời *tên khách*", rồi nhạc bắt đầu phát. |
| 2 | **Ảnh bìa** | Ảnh zoom chậm từ mờ sang rõ, tên cô dâu chú rể hiện dần từng chữ. Máy tính và điện thoại dùng hai ảnh khác nhau. |
| 3 | **Lời ngỏ** | Câu trích dẫn và lời ngỏ, kèm hình nhành lá được vẽ dần ra. |
| 4 | **Báo hỷ** | Chữ 囍, tên bố mẹ hai bên, tên cô dâu chú rể, ảnh trong khung vòm, giờ và ngày hôn lễ kèm âm lịch (tự tính). |
| 5 | **Polaroid & đĩa nhạc** | Ảnh kiểu polaroid đổi bằng hiệu ứng mờ dần. Đĩa than quay khi nhạc phát, có nút phát/dừng. |
| 6 | **Trình chiếu điện ảnh** | Ảnh ngang chuyển mờ dần qua nhau trong 2,8 giây, zoom chậm, có viền đen trên dưới như màn hình phim. |
| 7 | **Cuốn album 3D** | Bìa da mạ vàng, lật trang 3D, ảnh có góc dán và chú thích viết tay. Có nút tự lật, trên điện thoại vuốt được. |
| 8 | **Album lưới** | Toàn bộ ảnh. Bấm vào ảnh thì ảnh phóng to ra giữa màn hình, có nút "Trình chiếu chậm", vuốt được, dùng phím mũi tên được. |
| 9 | **Tiệc cưới** | Giờ tiệc và đồng hồ đếm ngược, ảnh nền trôi chậm hơn nội dung khi cuộn. |
| 10 | **Lịch & bản đồ** | Lịch tháng có trái tim đánh dấu ngày cưới, nút thêm vào Google Calendar hoặc tải file .ics, bản đồ ghim vị trí, nút Chỉ đường. |
| 11 | **Lịch trình** | Các mốc trong ngày cưới, kèm một đường kẻ vàng chạy theo vị trí cuộn. |
| 12 | **Xác nhận & lời chúc** | Khách bấm "Có / Không" tham dự, chọn số người; gửi lời chúc. Lời chúc hiện thành **bức tường lời chúc** cho mọi khách cùng xem, kèm pháo giấy vàng khi gửi. Dữ liệu lưu vào Google Sheet của bạn. *Tự ẩn khi chưa cài.* |
| 12b | **Hộp quà mừng** | *Đang tắt* (không hiện số tài khoản). |
| 13 | **Lời cảm ơn** | Ảnh nền cùng chữ "Thank you". |

Hiệu ứng chạy trên toàn trang: cánh hoa rơi, cuộn chuột có quán tính, tim bay khi chạm vào chỗ trống, vệt lấp lánh theo chuột, thanh vàng báo vị trí cuộn, ánh vàng lướt qua các tiêu đề.

---

## 2. Chạy thiệp

Thiệp chỉ gồm file tĩnh, nhưng dùng ES modules nên phải mở qua một server nhỏ (mở thẳng `index.html` sẽ ra trang trắng). Server đi kèm chỉ phục vụ file, không lưu dữ liệu.

**Yêu cầu:** Python 3.8 trở lên ([tải tại python.org](https://www.python.org/downloads/)). Khi cài nhớ tick **"Add Python to PATH"**.

**Windows:** nhấp đúp file **`start.bat`**, hoặc chạy:

```powershell
.\start.bat
```

**macOS / Linux:**

```sh
./start.sh
```

Trình duyệt sẽ tự mở <http://localhost:8080>. Cửa sổ dòng lệnh hiện ra như sau:

```
  ♥ Thiệp cưới đang chạy
    Máy này      : http://localhost:8080
    Cùng Wi-Fi   : http://192.168.x.x:8080      ← dùng cho điện thoại
    Tạo link mời : http://localhost:8080/tao-link.html
    Hướng dẫn    : http://localhost:8080/huong-dan.html
    Dừng server  : Ctrl + C
```

> ⚠️ Giữ cửa sổ này mở trong suốt thời gian dùng thiệp. Đóng cửa sổ là tắt thiệp.

Các tuỳ chọn khi chạy server:

```powershell
python server/server.py --port 9000         # đổi cổng
python server/server.py --host 127.0.0.1    # chỉ cho máy này truy cập
python server/server.py --open              # tự mở trình duyệt
```

Cũng có thể dùng server tĩnh bất kỳ, ví dụ `python -m http.server 8080` ngay trong thư mục dự án.

| Trang | Địa chỉ |
|---|---|
| Thiệp | `/` |
| Tạo link mời có tên khách | `/tao-link.html` |
| Hướng dẫn sử dụng | `/huong-dan.html` |

---

## 3. Mở trên điện thoại

1. Điện thoại bắt **cùng mạng Wi-Fi** với máy tính đang chạy thiệp.
2. Mở Chrome hoặc Safari trên điện thoại rồi gõ địa chỉ ở dòng **"Cùng Wi-Fi"**, ví dụ `http://192.168.0.67:8080`. Gõ đủ cả `http://` và `:8080`.
3. Lần đầu chạy, nếu Windows hỏi về tường lửa cho Python thì chọn **Allow / Cho phép**.

> Địa chỉ `192.168.x.x` có thể đổi khi máy tính kết nối lại Wi-Fi. Luôn xem dòng "Cùng Wi-Fi" mới nhất.
>
> Khách ở nơi khác hoặc dùng 4G sẽ **không** vào được, vì thiệp đang chạy trên máy của bạn. Xem [mục 11](#11-đưa-thiệp-lên-internet--sự-cố-thường-gặp) để biết cách đưa thiệp lên Internet.

---

## 4. Gửi thiệp cho khách

Thêm tham số vào cuối địa chỉ để thiệp ghi tên riêng từng khách:

```
http://192.168.x.x:8080/?to=Bạn Lan
http://192.168.x.x:8080/?to=Anh Tuấn và gia đình
```

| Tham số | Tác dụng |
|---|---|
| `to=Tên` | Tên hiện trên phong bì ("Gửi tới…") và trên lá thư |
| `nhom=giadinh` / `nhom=nhagai` | Loại thiệp: họ hàng nhà trai (09:00 CN, nhà trai) / khách nhà gái (09:00 CN, nhà gái). Không có `nhom` là thiệp bạn bè chú rể (16:00 T7). Ảnh bìa, đếm ngược, lịch, địa điểm, lịch trình đổi theo. Khai báo trong `groups` của `config.js`. |
| `skip` | Bỏ qua màn phong bì (tiện khi đang chỉnh sửa) |

**Cách nhanh nhất:** vào **`/tao-link.html`**, dán danh sách tên (mỗi dòng một người) rồi bấm **Tạo link**. Nút **Sao chép** sẽ chép kèm sẵn một câu mời để gửi qua Zalo hoặc Messenger. Danh sách chỉ lưu trên trình duyệt của máy bạn.

---

## 5. Sửa nội dung — `config.js`

Mở [`config.js`](config.js) bằng Notepad hoặc VS Code. Sửa chữ nằm trong dấu ngoặc kép, lưu lại, rồi bấm **F5** trên trang thiệp.

> ⚠️ Giữ nguyên dấu phẩy `,` và dấu ngoặc kép `"`. Nếu trang trắng sau khi sửa, nhiều khả năng là thiếu hoặc thừa một dấu phẩy. Bấm F12 → tab Console để xem lỗi.

### Cô dâu & chú rể

```js
groom: { name: "Mừng", fullName: "Nguyễn Văn Mừng", role: "Trưởng nam" },
bride: { name: "Thu",  fullName: "Nguyễn Thị Thu",  role: "Quý nữ" },
monogram: "M & T",          // chữ trên con dấu sáp
nameOrder: "groom-first",   // "groom-first" = chú rể trước · "bride-first" = cô dâu trước
```

- `name` là tên ngắn, hiện ở phong bì, ảnh bìa, polaroid, lời cảm ơn.
- `fullName` là họ tên đầy đủ, hiện ở phần báo hỷ.
- `nameOrder` quyết định tên ai đứng trước. Thứ tự cột gia đình cũng đổi theo.

### Gia đình hai bên

```js
families: {
  groom: { label: "Nhà trai", father: "…", mother: "…", address: "…" },
  bride: { label: "Nhà gái",  father: "…", mother: "…", address: "…" }
}
```

### Hôn lễ & tiệc cưới

```js
ceremony: { title: "Hôn lễ được cử hành tại", place: "Tư gia",
            datetime: "2026-12-27T13:00:00+07:00", lunar: "" },
party:    { datetime: "2026-12-27T09:00:00+07:00", lunar: "",
            placeName: "Tư gia", address: "…",
            mapLink: "https://goo.gl/maps/…",      // link nút "Chỉ đường"
            mapQuery: "20.806682,105.752545",      // toạ độ / từ khoá để nhúng bản đồ
            durationHours: 6 }                     // độ dài sự kiện khi thêm vào lịch
```

- **Ngày giờ** viết theo dạng `năm-tháng-ngàyTgiờ:phút:giây+07:00`. Thiệp luôn hiển thị theo giờ Việt Nam.
- **`lunar: ""`** thì thiệp **tự tính ngày âm lịch**, ví dụ "Tức ngày 19 tháng 11 năm Bính Ngọ". Nếu điền chữ vào thì thiệp dùng đúng chữ đó.
- Đồng hồ đếm ngược, lịch tháng và nút "Thêm vào lịch" đều lấy giờ từ `party.datetime`.
- **`mapLink`** để trống thì nút Chỉ đường tự tìm theo địa chỉ. **`mapQuery`** nhận từ khoá (ví dụ "Nhà hàng ABC, Hà Nội") hoặc toạ độ `vĩ độ,kinh độ`. Toạ độ chính xác hơn.
  - Lấy toạ độ: mở link Google Maps, nhìn dãy số dạng `20.806682, 105.752545` ở ô tìm kiếm hoặc trên thanh địa chỉ.
- **`otherPlaces`**: thêm địa điểm khác (cùng các khoá `label`, `placeName`, `address`, `mapLink`, `mapQuery`). Khi có từ hai địa điểm, thiệp hiện **đủ địa chỉ các nhà** thành từng thẻ, mỗi thẻ có nút **Chỉ đường** riêng; khách chạm vào thẻ nào thì bản đồ chuyển tới nhà đó. Địa điểm trong `party` là địa điểm chính (gắn nhãn "Hôn lễ & tiệc cưới"), hiện đầu tiên. Để `otherPlaces: []` nếu chỉ có một địa điểm.

### Lịch trình

```js
schedule: [
  { time: "09:00", title: "Đón khách & khai tiệc", icon: "toast" },
  { time: "13:00", title: "Hôn lễ",                icon: "rings" }
]
```

`icon` có các lựa chọn: `welcome` (ngôi nhà), `toast` (ly rượu), `rings` (nhẫn), `car` (xe hoa), `heart` (trái tim). Để danh sách rỗng `[]` thì phần Lịch trình bị ẩn.

### Chữ khác

| Khoá | Ý nghĩa |
|---|---|
| `quote.text`, `quote.author` | Câu trích dẫn ở phần Lời ngỏ |
| `story` | Đoạn lời ngỏ, cũng dùng ở trang đầu cuốn album |
| `thanks` | Lời cảm ơn cuối thiệp |
| `defaultGuest` | Tên hiện trên phong bì khi link không có `?to=` |

### Hộp quà mừng

Phần này **đang tắt** để không hiện số tài khoản cá nhân:

```js
gift: { enabled: false, accounts: [] },
```

Nếu sau này muốn bật lại thì đặt `enabled: true` và thêm tài khoản:

```js
accounts: [
  { owner: "Chú rể", name: "TEN CHU TK", bank: "Tên ngân hàng",
    bankId: "vcb", account: "số TK", qr: "assets/qr-chure.png" }
]
```

`qr` là đường dẫn ảnh QR. Nếu để trống mà đã điền `bankId` và `account` thì thiệp tự tạo mã VietQR (cần Internet).

---

## 6. Ảnh

Thiệp dùng hai cỡ ảnh, cùng tên file:

| Thư mục | Kích thước | Dùng cho |
|---|---|---|
| `assets/photos/` | cạnh dài 1800px | ảnh bìa, trình chiếu, ảnh phóng to |
| `assets/thumbs/` | cạnh dài 900px | album lưới, cuốn album, polaroid |

Ảnh gốc từ máy ảnh rất nặng (10MB trở lên), nên luôn dùng script dưới đây để thu nhỏ:

```powershell
pip install pillow
python scripts/optimize_photos.py "D:/thu-muc-anh-goc"
python scripts/optimize_photos.py "D:/anh-moi" --start 23      # đánh số tiếp từ 23.jpg, không ghi đè ảnh cũ
python scripts/optimize_photos.py "D:/anh" --keep-names        # giữ nguyên tên file gốc
```

Script in sẵn danh sách tên file để bạn dán vào config. Chọn ảnh cho từng vị trí trong `photos`:

| Khoá | Vị trí | Gợi ý |
|---|---|---|
| `heroDesktop` | Ảnh bìa trên máy tính | ảnh ngang |
| `heroMobile` | Ảnh bìa trên điện thoại | ảnh dọc |
| `invitation` | Khung vòm ở phần báo hỷ | ảnh dọc |
| `polaroid` | Ảnh polaroid đầu tiên | ảnh dọc |
| `countdown` | Nền phần tiệc cưới | bất kỳ |
| `footer` | Nền lời cảm ơn | bất kỳ |
| `cinema` + `cinemaCaptions` | Trình chiếu điện ảnh | ảnh ngang, 4–6 ảnh |
| `book` + `bookCaptions` | Cuốn album lật trang | ảnh dọc, 8–14 ảnh |
| `album` | Album lưới | tất cả ảnh, theo thứ tự |
| `focus` | Điểm lấy nét của từng ảnh | xem bên dưới |

**Căn khung tự động, không mất đầu.** Nhiều khung phải cắt bớt ảnh cho vừa: ảnh bìa, khung vòm, polaroid, cuốn album, trình chiếu, ảnh nền. `photos.focus` khai báo vùng khuôn mặt của từng ảnh theo %:

```js
focus: {
  "04.jpg": [13, 27],       // đỉnh đầu ở 13%, cằm ở 27% chiều cao ảnh
  "21.jpg": [22, 34, 61]    // số thứ 3: tâm ngang của cặp đôi ở 61% chiều rộng
}
```

`src/js/effects/focus.js` đo kích thước thật của từng khung trên từng màn hình rồi tự căn ảnh. Khuôn mặt nằm ở khoảng 2/5 chiều cao khung, phía trên đầu luôn chừa khoảng trống. Khi ảnh phóng to chậm, tâm phóng là khuôn mặt. Đổi ảnh mới thì đo lại hai số này; cách nhanh là mở ảnh, ước lượng đỉnh đầu và cằm ở bao nhiêu % chiều cao. Ảnh không khai báo dùng mặc định `[15, 35]`.

---

## 7. Nhạc nền

Thiệp chọn nguồn nhạc theo thứ tự ưu tiên: **YouTube → file mp3 → nhạc tự tạo**. Nguồn nào lỗi thì tự chuyển về nhạc tự tạo.

**1. Phát từ YouTube (khuyên dùng cho bài hát có bản quyền).** Dán link video vào config. Thiệp phát tiếng qua trình phát nhúng chính thức của YouTube, khung video được ẩn đi. Không cần tải file, repo cũng không chứa file nhạc nào.

```js
music: {
  youtube: "https://www.youtube.com/watch?v=xxxxxxxxxxx",   // nhận cả youtu.be/…, shorts/…
  autoplay: true,         // thử tự phát khi vừa mở trang
  title: "Beautiful In White",
  artist: "Shane Filan"
}
```

- Cần có mạng. Có thể có quảng cáo chen vào, tuỳ video.
- Nếu chủ video cấm nhúng, video bị gỡ, hoặc trình duyệt không cho phát (một số iPhone chặn phát YouTube ẩn), sau khoảng 6 giây thiệp tự chuyển sang bản Canon in D.
- Nên chọn video chính thức của ca sĩ hoặc hãng đĩa. Thử bằng cách mở thiệp, bấm mở phong bì, rồi mở F12 → Console: nếu thấy dòng `không phát được YouTube` thì video đó không nhúng được, hãy đổi video khác.
- **Đừng tải nhạc từ YouTube về** để dùng làm file mp3: việc này vi phạm điều khoản của YouTube.

**2. File mp3.** Chép file vào `assets/music/` rồi đặt `src: "assets/music/song.mp3"`. Chỉ dùng file bạn có quyền sử dụng, vì repo công khai trên GitHub sẽ phát tán file đó.

**3. Nhạc tự tạo (mặc định).** Khi để trống `youtube` và `src`, thiệp phát bản **Canon in D (Pachelbel)** phối cho piano. Code tự tạo cả bản nhạc lẫn tiếng đàn, dài khoảng 1 phút 30 giây và phát lặp lại. Đặt `preset: "musicbox"` để đổi sang hộp nhạc.

Với `autoplay: true`, thiệp **thử tự phát nhạc ngay khi mở trang**. Phần lớn trình duyệt (nhất là trên điện thoại, Zalo, Messenger) chặn phát nhạc có tiếng khi khách chưa chạm vào trang; khi đó nhạc bắt đầu ngay khi khách **chạm vào bất kỳ đâu** trên thiệp, thường là lúc mở phong bì. Bài hát **tự phát lại từ đầu** khi hết, nên khách ở lại bao lâu cũng có nhạc. Khách rời trang (chuyển tab, sang Zalo, khoá màn hình) thì nhạc tạm dừng, quay lại thì phát tiếp; nếu điện thoại chặn tự phát lại, nhạc sẽ tiếp tục ở lần chạm kế tiếp. Nút đĩa nhạc ở góc phải dưới dùng để bật hoặc tắt nhạc; khách đã bấm tắt thì chạm vào trang không tự bật lại.

---

## 8. Hiệu ứng

Bật hoặc tắt trong `config.js`:

```js
petals: true,            // cánh hoa rơi
effects: {
  hearts: true,          // chạm vào chỗ trống → tim bay lên
  sparkle: true,         // vệt lấp lánh theo chuột (chỉ máy tính)
  progress: true         // thanh vàng mảnh báo vị trí cuộn
}
```

Các hiệu ứng ánh sáng luôn bật (file `src/js/effects/glow.js`):

- Mở phong bì: luồng sáng vàng toả ra và pháo giấy vàng, tim đỏ rơi chậm như quay chậm.
- Đốm sáng bokeh trôi lơ lửng ở các phần nền tối (đĩa nhạc, tiệc cưới, lịch trình, lời cảm ơn).
- Vệt sáng "light leak" lướt chậm qua ảnh bìa.
- Ảnh khung vòm ở phần báo hỷ được vén rèm sáng khi cuộn tới, kèm một vệt sáng chạy qua.
- Gạch vàng mảnh vẽ dần dưới mỗi tiêu đề.

Nếu điện thoại hoặc máy tính đang bật chế độ **giảm chuyển động** (Reduce motion), thiệp tự giảm hiệu ứng.

Chỉnh tốc độ (dành cho người sửa code):

| Hiệu ứng | Vị trí |
|---|---|
| Thời gian hiện dần của các phần | `--reveal-time` trong `src/styles/tokens.css` |
| Các bước mở phong bì | `STEPS` trong `src/js/sections/intro.js` |
| Thời gian lật trang, tốc độ tự lật | `FLIP_MS`, `AUTO_MS` trong `src/js/sections/book.js` |
| Thời gian đổi ảnh trình chiếu | `INTERVAL` trong `src/js/sections/cinema.js` |
| Thời gian mỗi ảnh khi trình chiếu chậm | `SLIDE_MS` trong `src/js/components/lightbox.js` |
| Độ "trôi" khi cuộn chuột | `EASE` trong `src/js/effects/smooth-scroll.js` |
| Bảng màu, font | `src/styles/tokens.css` |

---

## 8b. Xác nhận tham dự & lời chúc (Google Sheet)

Thiệp chạy trên GitHub Pages nên không có máy chủ. Để khách gửi được xác nhận và lời chúc, thiệp gửi dữ liệu tới một **Google Apps Script** gắn với **Google Sheet của bạn**. Miễn phí, chỉ bạn xem được bảng tính, và **lời chúc hiện ngay trên thiệp** cho mọi khách cùng đọc.

**Cài đặt (khoảng 5 phút, làm một lần):**

1. Mở **https://sheets.new** để tạo Google Sheet mới, đặt tên ví dụ *Thiệp cưới Thu & Mừng*.
2. Menu **Tiện ích mở rộng → Apps Script**.
3. Xoá code mẫu, dán toàn bộ nội dung file [`google-apps-script/Code.gs`](google-apps-script/Code.gs), bấm **Lưu**.
4. Bấm **Triển khai → Tùy chọn triển khai mới**:
   - Loại (biểu tượng bánh răng): **Ứng dụng web**
   - Thực thi dưới dạng: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai**
5. Bấm **Triển khai**, cấp quyền cho tài khoản Google của bạn (nếu hiện "Google chưa xác minh ứng dụng này": **Nâng cao → Đi tới … → Cho phép**; đây là script của chính bạn).
6. Sao chép **URL ứng dụng web** (dạng `https://script.google.com/macros/s/…/exec`) rồi dán vào `config.js`:

```js
guestbook: {
  endpoint: "https://script.google.com/macros/s/……/exec",
  rsvp: true,      // form xác nhận tham dự
  wishes: true     // form gửi lời chúc + bức tường lời chúc
}
```

7. Commit và push `config.js` lên GitHub. Mở thiệp, gửi thử một lời chúc, rồi xem trong Google Sheet.

**Xem và quản lý:**

- Trang tính **"Tham dự"**: thời gian, tên, có/không, số người, ghi chú. Một khách gửi lại nhiều lần thì lấy dòng mới nhất.
- Trang tính **"Lời chúc"**: muốn ẩn một lời chúc khỏi thiệp, gõ `x` vào cột **Ẩn** của dòng đó.
- Sửa `Code.gs` xong phải vào **Triển khai → Quản lý triển khai → ✏️ → Phiên bản: Phiên bản mới** thì mới có hiệu lực (URL giữ nguyên).
- Để trống `endpoint` thì cả phần này biến mất khỏi thiệp.

Link mời có `?to=Tên` thì ô "Tên của bạn" được điền sẵn. Thiệp nhớ xác nhận khách đã gửi trên máy của họ, nên lần sau mở lại sẽ thấy thẻ "Cảm ơn bạn" kèm nút **Sửa lại**.

---

## 9. Cấu trúc dự án

```
thiep-cuoi/
├─ index.html                 Khung HTML của thiệp
├─ config.js                  ★ Toàn bộ nội dung — người dùng chỉ sửa file này
├─ tao-link.html              Trang tạo link mời có tên khách
├─ huong-dan.html             Trang hướng dẫn sử dụng
├─ start.bat / start.sh       Chạy server và mở trình duyệt
│
├─ assets/
│  ├─ photos/                 Ảnh lớn (1800px)
│  ├─ thumbs/                 Ảnh nhỏ (900px), cùng tên với ảnh lớn
│  └─ music/                  Nhạc nền mp3 (tuỳ chọn)
│
├─ src/
│  ├─ js/
│  │  ├─ main.js              Điểm vào: tạo ctx rồi chạy từng section
│  │  ├─ links.js             Code trang tạo link mời
│  │  ├─ core/
│  │  │  ├─ config.js         Đọc và kiểm tra window.WEDDING, tính sẵn chữ hiển thị
│  │  │  ├─ dom.js            $, $$, h() tạo phần tử, bindText, toast, copyText
│  │  │  ├─ bus.js            Event bus giữa các section
│  │  │  ├─ format.js         Ngày giờ theo múi giờ Việt Nam, định dạng .ics
│  │  │  └─ lunar.js          Đổi dương lịch → âm lịch Việt Nam
│  │  ├─ effects/
│  │  │  ├─ reveal.js         Hiện dần khi cuộn tới ([data-reveal])
│  │  │  ├─ smooth-scroll.js  Cuộn chuột có quán tính
│  │  │  ├─ parallax.js       Ảnh nền trôi chậm ([data-parallax])
│  │  │  ├─ particles.js      Cánh hoa rơi, bụi vàng
│  │  │  ├─ split-text.js     Tách chữ để hiện dần từng ký tự
│  │  │  ├─ glow.js           Pháo giấy vàng, luồng sáng, đốm sáng bokeh
│  │  │  └─ flourish.js       Tim bay, lấp lánh, thanh tiến trình
│  │  ├─ audio/
│  │  │  ├─ music.js          Trình phát nhạc: YouTube → mp3 → nhạc tự tạo
│  │  │  ├─ youtube.js        Phát tiếng từ video YouTube (trình phát nhúng ẩn)
│  │  │  ├─ piano.js          Bộ giả lập tiếng piano (Web Audio)
│  │  │  ├─ canon.js          Bản phối Canon in D cho piano
│  │  │  └─ music-box.js      Giai điệu hộp nhạc tạo bằng Web Audio
│  │  ├─ components/
│  │  │  └─ lightbox.js       Phóng to ảnh, trình chiếu chậm
│  │  └─ sections/            Mỗi phần thiệp là một module
│  │     ├─ index.js          ★ Danh sách các section (registry)
│  │     ├─ intro.js  hero.js  invite.js  vinyl.js  cinema.js  book.js
│  │     ├─ gallery.js  party.js  calendar.js  map.js  timeline.js
│  │     ├─ guestbook.js      Xác nhận tham dự + lời chúc (Google Sheet)
│  │     └─ gift.js  footer.js
│  └─ styles/
│     ├─ main.css             Nhập (@import) tất cả các file CSS
│     ├─ tokens.css           ★ Màu, font, tốc độ chuyển động
│     ├─ base.css             Reset, layout, hiệu ứng hiện dần, nút
│     ├─ components/          ui (lightbox, toast, nút nhạc) · effects
│     ├─ sections/            CSS riêng cho từng section
│     └─ pages/               links.css · docs.css
│
├─ google-apps-script/
│  └─ Code.gs                 Dán vào Apps Script của Google Sheet để nhận xác nhận & lời chúc
│
├─ server/
│  └─ server.py               Server tĩnh, chỉ phục vụ file (thư viện chuẩn)
│
└─ scripts/
   └─ optimize_photos.py      Thu nhỏ ảnh cho web
```

---

## 10. Phát triển & mở rộng

### Kiến trúc

- **Chỉ có frontend.** Không có máy chủ riêng; mọi nội dung đọc từ `config.js`. Xác nhận tham dự và lời chúc (tuỳ chọn) đi qua Google Apps Script của bạn (`src/js/sections/guestbook.js`, `google-apps-script/Code.gs`).
- **Không có bước build.** Code dùng ES modules nên phải mở qua server, không mở bằng `file://`.
- `main.js` tạo một đối tượng **`ctx`** rồi truyền cho mọi section:

  ```js
  ctx = {
    cfg,     // cấu hình đã xử lý: cfg.raw (nội dung config.js), cfg.texts, cfg.dates, cfg.flags
    bus,     // bus.on(evt, fn) · bus.emit(evt, data)
    music,   // music.play() · pause() · toggle() · playing · progress()
    smooth   // smooth.disable() · enable() · to(el)
  }
  ```

- Sự kiện trên bus: `intro:open`, `site:opened`, `music:change`, `lightbox:open`, `lightbox:close`.
- Mỗi section được khởi tạo trong `try/catch` riêng, nên một phần bị lỗi không làm hỏng cả trang.
- Muốn debug thì mở Console và gõ `__wedding` để xem `ctx`.

### Các thuộc tính HTML hữu ích

| Thuộc tính | Tác dụng |
|---|---|
| `data-k="duong.dan"` | Tự điền chữ từ config (vd `families.groom.father`) hoặc từ `cfg.texts` (vd `first`, `partyTime`) |
| `data-reveal` · `="left"` · `="right"` · `="zoom"` | Hiện dần khi cuộn tới |
| `style="--d:.3s"` | Độ trễ trước khi hiện |
| `data-parallax="0.15"` | Trôi chậm hơn nội dung khi cuộn |
| `class="no-smooth"` | Vùng tự cuộn bên trong, không bị cuộn quán tính chặn |

### Thêm một section mới

Ví dụ thêm phần "Chuyện tình yêu":

1. **HTML:** thêm vào `index.html`

   ```html
   <section id="love-story" class="sec paper">
     <div class="wrap">
       <h2 class="title" data-reveal>Chuyện Tình Yêu</h2>
       <div id="loveList"></div>
     </div>
   </section>
   ```

2. **JS:** tạo `src/js/sections/love-story.js`

   ```js
   import { $, h } from '../core/dom.js';
   import { observeReveal } from '../effects/reveal.js';

   export default {
     name: 'love-story',
     init({ cfg }) {
       const items = cfg.raw.loveStory || [];
       if (!items.length) return $('#love-story').remove();
       items.forEach(it => $('#loveList').append(h('p', { 'data-reveal': '' }, `${it.year} — ${it.text}`)));
     }
   };
   ```

   Section khởi tạo trước `initReveal()`, nên phần tử tạo trong `init` tự có hiệu ứng hiện dần. Chỉ cần gọi `observeReveal(el)` cho phần tử tạo về sau.

3. **Đăng ký:** import và thêm vào mảng trong `src/js/sections/index.js`.
4. **CSS:** tạo `src/styles/sections/love-story.css` rồi thêm `@import` vào `src/styles/main.css`.
5. **Dữ liệu:** thêm `loveStory: [{ year: "2020", text: "Lần đầu gặp nhau" }]` vào `config.js`.

Muốn **tắt một section:** xoá nó khỏi `sections/index.js` và xoá thẻ `<section>` tương ứng.

### Đổi giao diện

- Màu và font: sửa biến trong `src/styles/tokens.css` (`--olive`, `--gold`, `--wine`, `--script`, …).
- Các nền có sẵn cho section: `paper`, `paper-2` (nền giấy), `forest` (nền xanh đậm), `photo-bg` (nền ảnh).

---

## 11. Đưa thiệp lên Internet & sự cố thường gặp

Vì thiệp chỉ có file tĩnh, có thể đưa **nguyên thư mục** lên một hosting tĩnh miễn phí để khách ở đâu cũng mở được, máy tính không cần bật:

- **Netlify Drop:** kéo thả thư mục `thiep-cuoi` vào trang app.netlify.com/drop.
- **GitHub Pages:** đẩy thư mục lên một repo rồi bật Pages.
- **Cloudflare Pages / Vercel:** tương tự, chọn "không có bước build".

Sau khi có tên miền, dán nó vào ô "Địa chỉ gốc" ở `/tao-link.html` để tạo link mời.

> Lưu ý: đưa lên mạng nghĩa là ai có link cũng xem được ảnh và địa chỉ nhà. Chỉ gửi link cho người được mời.

### Sự cố thường gặp

| Hiện tượng | Cách xử lý |
|---|---|
| Mở trực tiếp `index.html` thì trang trắng | Phải chạy qua server: dùng `start.bat` |
| Sửa config xong trang trắng | Thiếu hoặc thừa dấu phẩy hay dấu ngoặc kép. Bấm F12 → Console để xem dòng lỗi |
| Sửa config mà không thấy thay đổi | Bấm **Ctrl + F5** |
| Điện thoại không vào được | Kiểm tra cùng Wi-Fi, gõ đủ `http://…:8080`, cho phép Python qua tường lửa Windows |
| Báo lỗi cổng 8080 đang bận | Đã có một server khác đang chạy. Tắt nó đi, hoặc chạy với `--port 9000` |
| Bản đồ, phông chữ không hiện | Các phần này tải từ Internet (Google Maps, Google Fonts), cần có mạng |
| Không có tiếng nhạc | Nhạc chỉ phát sau khi bấm mở phong bì. Kiểm tra điện thoại có đang ở chế độ im lặng không |
| Muốn khách ở xa cũng xem được | Đưa thư mục lên hosting tĩnh như hướng dẫn ở trên |

---

<p align="center"><i>Chúc hai bạn trăm năm hạnh phúc ♥</i></p>
