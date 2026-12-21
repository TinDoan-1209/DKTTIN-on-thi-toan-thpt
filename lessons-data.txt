const LESSONS_DATA = {
  "10": {
    gradeName: "TOÁN LỚP 10 (GDPT 2018)",
    chapters: [
      {
        chapterId: "10-c1",
        chapterTitle: "Chương I: Mệnh đề và Tập hợp",
        lessons: [
          {
            lessonId: "10-c1-b1",
            title: "Bài 1: Mệnh đề",
            durationMinutes: 15,
            summary: "• Mệnh đề là câu khẳng định có tính đúng hoặc sai (không thể vừa đúng vừa sai).<br>• Mệnh đề phủ định của $P$ ký hiệu là $\\overline{P}$.<br>• Mệnh đề kéo theo $P \\Rightarrow Q$ chỉ sai khi $P$ đúng và $Q$ sai.",
            part1: [
              {
                q: "Trong các câu sau, câu nào là một mệnh đề toán học?",
                options: [
                  "Hôm nay trời đẹp quá!",
                  "$2$ là số nguyên tố chẵn duy nhất.",
                  "Bạn đã làm bài tập Toán chưa?",
                  "$x + 3 > 5$"
                ],
                answer: 1,
                explain: "'$2$ là số nguyên tố chẵn duy nhất' là khẳng định đúng nên là mệnh đề. Câu cảm thán, câu hỏi và câu chứa biến không phải là mệnh đề."
              }
            ],
            part2: [
              {
                q: "Cho mệnh đề $P$: '$\\forall x \\in \\mathbb{R}, x^2 + 1 > 0$'. Xét tính đúng sai của các khẳng định sau:",
                statements: [
                  { text: "a) $P$ là một mệnh đề đúng.", isTrue: true },
                  { text: "b) Mệnh đề phủ định $\\overline{P}$ là '$\\exists x \\in \\mathbb{R}, x^2 + 1 < 0$'.", isTrue: false },
                  { text: "c) Mệnh đề phủ định $\\overline{P}$ là '$\\exists x \\in \\mathbb{R}, x^2 + 1 \\le 0$'.", isTrue: true },
                  { text: "d) Mệnh đề $\\overline{P}$ có giá trị chân lý là Sai.", isTrue: true }
                ],
                explain: "Phủ định của $\\forall$ là $\\exists$, phủ định của $>$ là $\\le$. Vì $P$ đúng nên $\\overline{P}$ sai."
              }
            ],
            part3: []
          },
          {
            lessonId: "10-c1-b2",
            title: "Bài 2: Tập hợp và các phép toán trên tập hợp",
            durationMinutes: 20,
            summary: "• Giao: $A \\cap B = \\{x \\mid x \\in A \\text{ và } x \\in B\\}$.<br>• Hợp: $A \\cup B = \\{x \\mid x \\in A \\text{ hoặc } x \\in B\\}$.<br>• Hiệu: $A \\setminus B = \\{x \\mid x \\in A \\text{ và } x \\notin B\\}$.",
            part1: [
              {
                q: "Cho hai tập hợp $A = (-2; 3]$ và $B = [1; 5)$. Tập hợp $A \\cap B$ là:",
                options: ["$(-2; 5)$", "$[1; 3]$", "$(-2; 1)$", "$(3; 5)$"],
                answer: 1,
                explain: "Biểu diễn trên trục số, phần chung của $(-2; 3]$ và $[1; 5)$ là đoạn $[1; 3]$."
              }
            ],
            part2: [],
            part3: [
              {
                q: "Lớp 10A có 45 học sinh, trong đó có 25 em thích môn Toán, 20 em thích môn Văn và 10 em thích cả hai môn. Hỏi có bao nhiêu học sinh không thích môn nào trong hai môn trên?",
                answer: "10",
                explain: "Số học sinh thích ít nhất một trong hai môn là $25 + 20 - 10 = 35$. Số học sinh không thích môn nào là $45 - 35 = 10$."
              }
            ]
          }
        ]
      },
      {
        chapterId: "10-c2",
        chapterTitle: "Chương IX: Tính xác suất theo định nghĩa cổ điển",
        lessons: [
          {
            lessonId: "10-c9-b1",
            title: "Bài 27: Thực hành tính xác suất theo định nghĩa cổ điển",
            durationMinutes: 20,
            summary: "• Không gian mẫu $\\Omega$: tập hợp tất cả các kết quả có thể xảy ra.<br>• Công thức xác suất cổ điển: $P(A) = \\dfrac{n(A)}{n(\\Omega)}$ với $0 \\le P(A) \\le 1$.",
            part1: [
              {
                q: "Rút ngẫu nhiên 1 lá bài từ bộ bài tú lơ khơ 52 lá. Xác suất để rút được lá Át là:",
                options: ["$\\dfrac{1}{52}$", "$\\dfrac{1}{13}$", "$\\dfrac{4}{13}$", "$\\dfrac{1}{4}$"],
                answer: 1,
                explain: "Bộ bài có 4 lá Át trong tổng số 52 lá, nên $P = \\dfrac{4}{52} = \\dfrac{1}{13}$."
              }
            ],
            part2: [],
            part3: []
          }
        ]
      }
    ]
  },

  "11": {
    gradeName: "TOÁN LỚP 11 (GDPT 2018)",
    chapters: [
      {
        chapterId: "11-c1",
        chapterTitle: "Chương I: Hàm số lượng giác và Phương trình lượng giác",
        lessons: [
          {
            lessonId: "11-c1-b1",
            title: "Bài 1: Giá trị lượng giác của góc lượng giác",
            durationMinutes: 20,
            summary: "• Đổi đơn vị: $180^\\circ = \\pi\\text{ rad}$.<br>• Hệ thức cơ bản: $\\sin^2\\alpha + \\cos^2\\alpha = 1$; $1 + \\tan^2\\alpha = \\dfrac{1}{\\cos^2\\alpha}$.",
            part1: [
              {
                q: "Góc có số đo $\\dfrac{3\\pi}{4}$ đổi sang độ bằng:",
                options: ["$120^\\circ$", "$135^\\circ$", "$150^\\circ$", "$225^\\circ$"],
                answer: 1,
                explain: "$\\dfrac{3\\pi}{4} \\cdot \\dfrac{180^\\circ}{\\pi} = 135^\\circ$."
              }
            ],
            part2: [],
            part3: []
          }
        ]
      },
      {
        chapterId: "11-c2",
        chapterTitle: "Chương II: Dãy số. Cấp số cộng và Cấp số nhân",
        lessons: [
          {
            lessonId: "11-c2-b2",
            title: "Bài 6: Cấp số cộng",
            durationMinutes: 20,
            summary: "• Số hạng tổng quát: $u_n = u_1 + (n - 1)d$.<br>• Tổng $n$ số hạng đầu: $S_n = \\dfrac{n(u_1 + u_n)}{2} = \\dfrac{n[2u_1 + (n - 1)d]}{2}$.",
            part1: [
              {
                q: "Cho cấp số cộng $(u_n)$ có $u_1 = 3$ và công sai $d = -2$. Giá trị của $u_5$ là:",
                options: ["$-5$", "$-7$", "$11$", "$13$"],
                answer: 0,
                explain: "$u_5 = u_1 + 4d = 3 + 4(-2) = -5$."
              }
            ],
            part2: [],
            part3: [
              {
                q: "Tính tổng $10$ số hạng đầu của cấp số cộng có $u_1 = 2$ và công sai $d = 3$.",
                answer: "155",
                explain: "$S_{10} = \\dfrac{10 \\cdot [2 \\cdot 2 + 9 \\cdot 3]}{2} = 5 \\cdot 31 = 155$."
              }
            ]
          }
        ]
      }
    ]
  },

  "12": {
    gradeName: "TOÁN LỚP 12 (GDPT 2018)",
    chapters: [
      {
        chapterId: "12-c1",
        chapterTitle: "Chương I: Ứng dụng đạo hàm để khảo sát và vẽ đồ thị hàm số",
        lessons: [
          {
            lessonId: "12-c1-b1",
            title: "Bài 1: Tính đơn điệu và cực trị của hàm số",
            durationMinutes: 25,
            summary: "• Nếu $f'(x) > 0, \\forall x \\in (a; b)$ thì hàm số đồng biến trên $(a; b)$.<br>• Nếu $f'(x)$ đổi dấu từ dương sang âm khi qua $x_0$ thì $x_0$ là điểm cực đại.",
            part1: [
              {
                q: "Cho hàm số $y = -x^3 + 3x^2 - 1$. Hàm số đồng biến trên khoảng nào dưới đây?",
                options: ["$(-\\infty; 0)$", "$(0; 2)$", "$(2; +\\infty)$", "$(-1; 1)$"],
                answer: 1,
                explain: "$y' = -3x^2 + 6x > 0 \\Leftrightarrow 0 < x < 2$. Vậy hàm số đồng biến trên $(0; 2)$."
              }
            ],
            part2: [],
            part3: []
          },
          {
            lessonId: "12-c1-b3",
            title: "Bài 3: Đường tiệm cận của đồ thị hàm số",
            durationMinutes: 20,
            summary: "• TCN $y = y_0$ nếu $\\lim_{x \\to +\\infty} f(x) = y_0$ hoặc $\\lim_{x \\to -\\infty} f(x) = y_0$.<br>• TCĐ $x = x_0$ nếu giới hạn một bên tại $x_0$ bằng $\\pm\\infty$.",
            part1: [
              {
                q: "Đồ thị hàm số $y = \\dfrac{3x - 1}{x - 2}$ có đường tiệm cận đứng là:",
                options: ["$x = 3$", "$y = 3$", "$x = 2$", "$y = 2$"],
                answer: 2,
                explain: "Nghiệm của mẫu là $x = 2$ (không làm tử bằng 0), nên tiệm cận đứng là $x = 2$."
              }
            ],
            part2: [],
            part3: []
          }
        ]
      },
      {
        chapterId: "12-c2",
        chapterTitle: "Chương II: Vectơ và hệ trục tọa độ trong không gian",
        lessons: [
          {
            lessonId: "12-c2-b2",
            title: "Bài 7: Hệ trục tọa độ trong không gian Oxyz",
            durationMinutes: 20,
            summary: "• Tọa độ điểm $M(x; y; z) \\Leftrightarrow \\overrightarrow{OM} = x\\vec{i} + y\\vec{j} + z\\vec{k}$.<br>• Trung điểm $I$ của $AB$: $I\\left(\\dfrac{x_A+x_B}{2}; \\dfrac{y_A+y_B}{2}; \\dfrac{z_A+z_B}{2}\\right)$.",
            part1: [
              {
                q: "Trong không gian $Oxyz$, cho $A(1; -2; 3)$ và $B(3; 4; -1)$. Tọa độ trung điểm $I$ của đoạn thẳng $AB$ là:",
                options: ["$I(2; 1; 1)$", "$I(1; 3; -2)$", "$I(4; 2; 2)$", "$I(2; 2; 2)$"],
                answer: 0,
                explain: "$I\\left(\\dfrac{1+3}{2}; \\dfrac{-2+4}{2}; \\dfrac{3-1}{2}\\right) = (2; 1; 1)$."
              }
            ],
            part2: [],
            part3: []
          }
        ]
      }
    ]
  }
};
