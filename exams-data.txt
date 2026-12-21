const EXAMS = {
  de01: {
    id: 'de01',
    tag: 'ĐỀ CHÍNH THỨC • MÃ 101',
    title: 'Đề thi thử TN THPT 2027 - Đề số 01',
    durationMinutes: 90,
    desc: 'Bám sát cấu trúc đề minh họa • Đầy đủ 3 phần: Trắc nghiệm, Đúng/Sai, Trả lời ngắn.',
    part1: [
      {
        q: 'Cho hàm số $y = x^3 - 3x + 2$. Tọa độ điểm cực đại của đồ thị hàm số là:',
        image: '', // Nếu có ảnh, điền ví dụ: 'images/cau1-de01.png'
        options: ['$(-1; 4)$', '$(1; 0)$', '$(4; -1)$', '$(0; 2)$'],
        answer: 0,
        explain: 'Ta có $y\' = 3x^2 - 3 = 0 \\Leftrightarrow x = \\pm 1$. Bảng biến thiên cho thấy hàm số đạt cực đại tại $x = -1$, khi đó $y(-1) = 4$. Vậy điểm cực đại là $(-1; 4)$.'
      },
      {
        q: 'Tích phân $I = \\int_0^1 (2x + 1)\\,\\mathrm{d}x$ bằng:',
        image: '',
        options: ['$1$', '$2$', '$3$', '$4$'],
        answer: 1,
        explain: '$I = (x^2 + x)\\Big|_0^1 = (1^2 + 1) - 0 = 2$.'
      },
      {
        q: 'Trong không gian $Oxyz$, mặt phẳng $(P): 2x - y + 3z - 5 = 0$ có một vectơ pháp tuyến là:',
        image: '',
        options: ['$\\vec{n} = (2; 1; 3)$', '$\\vec{n} = (2; -1; -5)$', '$\\vec{n} = (2; -1; 3)$', '$\\vec{n} = (-2; -1; 3)$'],
        answer: 2,
        explain: 'Hệ số của $x, y, z$ trong phương trình mặt phẳng $(P)$ lần lượt là $2; -1; 3$, nên $\\vec{n} = (2; -1; 3)$.'
      }
    ],
    part2: [
      {
        q: 'Cho hàm số $f(x) = \\dfrac{2x - 1}{x + 1}$. Xét tính đúng sai của các mệnh đề sau:',
        image: '',
        statements: [
          { text: 'a) Tập xác định của hàm số là $D = \\mathbb{R} \\setminus \\{-1\\}$.', isTrue: true },
          { text: 'b) Đồ thị hàm số có tiệm cận ngang là đường thẳng $y = -1$.', isTrue: false },
          { text: 'c) Hàm số đồng biến trên từng khoảng xác định.', isTrue: true },
          { text: 'd) Giao điểm của hai đường tiệm cận là $I(-1; 2)$.', isTrue: true }
        ],
        explain: 'a) Đúng. b) Sai vì tiệm cận ngang là $y = 2$. c) Đúng vì $y\' = \\dfrac{3}{(x+1)^2} > 0, \\forall x \\ne -1$. d) Đúng.'
      }
    ],
    part3: [
      {
        q: 'Một hộp đựng 5 viên bi xanh và 3 viên bi đỏ. Lấy ngẫu nhiên đồng thời 2 viên bi. Tính xác suất để 2 viên bi lấy ra cùng màu (làm tròn kết quả đến hàng phần trăm).',
        image: '',
        answer: '0.46',
        explain: 'Số phần tử không gian mẫu: $n(\\Omega) = C_8^2 = 28$. Số cách lấy 2 bi cùng màu: $C_5^2 + C_3^2 = 10 + 3 = 13$. Xác suất $P = \\dfrac{13}{28} \\approx 0,46$.'
      }
    ]
  },
  de02: {
    id: 'de02',
    tag: 'CHUYÊN ĐỀ XÁC SUẤT • LỚP 10',
    title: 'Đề luyện tập Xác suất cổ điển - Đề số 02',
    durationMinutes: 45,
    desc: 'Ôn tập trọng tâm quy tắc đếm, phép thử ngẫu nhiên và tính xác suất biến cố.',
    part1: [
      {
        q: 'Gieo một con xúc xắc cân đối và đồng chất một lần. Xác suất để mặt xuất hiện có số chấm là số chẵn bằng:',
        image: '',
        options: ['$\\dfrac{1}{6}$', '$\\dfrac{1}{3}$', '$\\dfrac{1}{2}$', '$\\dfrac{2}{3}$'],
        answer: 2,
        explain: 'Không gian mẫu $\\Omega = \\{1;2;3;4;5;6\\} \\Rightarrow n(\\Omega) = 6$. Biến cố $A = \\{2;4;6\\} \\Rightarrow n(A) = 3$. Vậy $P(A) = \\dfrac{3}{6} = \\dfrac{1}{2}$.'
      }
    ],
    part2: [
      {
        q: 'Từ một nhóm gồm 6 học sinh nam và 4 học sinh nữ, chọn ngẫu nhiên 3 học sinh tham gia đội văn nghệ.',
        image: '',
        statements: [
          { text: 'a) Số phần tử của không gian mẫu là $120$.', isTrue: true },
          { text: 'b) Xác suất để chọn được 3 học sinh nam là $\\dfrac{1}{6}$.', isTrue: true },
          { text: 'c) Xác suất để chọn được ít nhất 1 học sinh nữ là $\\dfrac{1}{6}$.', isTrue: false },
          { text: 'd) Xác suất để chọn được 2 nam và 1 nữ là $\\dfrac{1}{2}$.', isTrue: true }
        ],
        explain: 'a) $C_{10}^3 = 120$ (Đúng). b) $\\dfrac{C_6^3}{120} = \\dfrac{20}{120} = \\dfrac{1}{6}$ (Đúng). c) Ít nhất 1 nữ là $1 - \\dfrac{1}{6} = \\dfrac{5}{6}$ (Sai). d) $\\dfrac{C_6^2 \\cdot C_4^1}{120} = \\dfrac{60}{120} = \\dfrac{1}{2}$ (Đúng).'
      }
    ],
    part3: [
      {
        q: 'Gieo đồng thời hai đồng xu cân đối. Tính xác suất để có đúng một đồng xu xuất hiện mặt sấp.',
        image: '',
        answer: '0.5',
        explain: '$\\Omega = \\{SS, SN, NS, NN\\}$. Biến cố có đúng 1 mặt sấp là $\\{SN, NS\\}$, nên $P = \\dfrac{2}{4} = 0,5$.'
      }
    ]
  }
};
