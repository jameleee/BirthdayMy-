// CHỈ CẦN SỬA FILE NÀY, sau đó lưu và reload index.html.
// ASCII | CINEMATIC | LOVE | GESTURE
const VIEW_MODE = 'LOVE';

window.CHRISTMAS_SETTINGS = {
  VIEW_MODE,
  SITE_TITLE: VIEW_MODE === 'LOVE' ? 'Happy Birthday' : 'Christmas 2026',
  BRAND: VIEW_MODE === 'LOVE' ? 'Dành riêng cho em' : 'Winter / 2026',
  MUSIC_ENABLED: true, // hiện nút nhạc; người xem cần chạm để phát
  ASCII: { SHOW_SOURCE_BY_DEFAULT: false },
  LOVE: {
    MEMORY_ANIMATION: {
      PATH: 'SIDES', // SIDES: 2 ảnh mỗi bên, ORBIT: xoay vòng quanh cây
      PERIOD_SECONDS: 52, // thời gian một vòng, càng lớn càng chậm
      MOTION_AMOUNT: 1, // 0 = đứng yên trong SIDES, 1 = chuyển động nhẹ
    },
    GIFT_MESSAGE: 'Chúc mừng sinh nhật em!\n\nAnh thích nụ cười của em, mà cái liếc mắt tinh nghịch kia thì anh cũng mê. Tuổi mới, anh mong em có thật nhiều ngày vui, làm được những điều em ấp ủ và luôn thấy mình được yêu thương.\n\nCòn anh chỉ ước năm nào cũng được ngồi cạnh em, đợi em thổi nến. ♥',
    // Trái trên, trái dưới, phải trên, phải dưới
    PHOTOS: [
      'assets/photos/liec-yeu.webp', 'assets/photos/dieu-uoc.webp',
      'assets/photos/nu-cuoi.webp', 'assets/photos/tha-tim.webp',
    ],
    PHOTO_LABELS: ['Liếc yêu', 'Điều ước', 'Nụ cười', 'Thả tim'],
    // Vùng vuông hiển thị trong khung [x, y, cạnh] tính bằng pixel trên ảnh gốc.
    // Đường dẫn mới sẽ tự căn giữa nếu không có cấu hình riêng.
    PHOTO_FRAMES: {
      'assets/photos/liec-yeu.webp': [0, 45, 1152],
      'assets/photos/dieu-uoc.webp': [30, 495, 800],
      'assets/photos/nu-cuoi.webp': [492, 0, 820],
      'assets/photos/tha-tim.webp': [255, 145, 970],
    },
  },
  GESTURE: {
    MODEL_URL: 'https://cdn.jsdelivr.net/npm/@mediapipe/hands@0.4.1675469240',
  },
  VIEWS: {
    ASCII: {
      id: 'A', title: 'ASCII Original', hud: 'ASCII / POINT CLOUD',
      description: 'Bản ASCII từ mô hình gốc, có chế độ xem source Python.',
      greeting: 'M E R R Y   C H R I S T M A S   2 0 2 6', subtitle: '',
    },
    CINEMATIC: {
      id: 'B', title: 'Cinematic 3D', hud: 'CINEMATIC / POINT CLOUD',
      description: 'Hạt sáng 3D, ánh sao và tuyết. Chạm để bật nhạc.',
      greeting: 'Merry Christmas', subtitle: 'May your winter be filled with light.',
    },
    LOVE: {
      id: 'C', title: 'Love Edition', hud: 'HAPPY BIRTHDAY',
      description: 'Chạm vào từng khung để xem ảnh đầy đủ.',
      greeting: 'Chúc mừng sinh nhật em!', subtitle: 'Nhắm mắt lại và ước một điều nhé.',
    },
    GESTURE: {
      id: 'D', title: 'Gesture Control', hud: 'GESTURE / POINT CLOUD',
      description: 'Camera tùy chọn; chuột và cảm ứng luôn hoạt động.',
      greeting: 'Merry Christmas', subtitle: 'May your winter be filled with light.',
    },
  },
};
