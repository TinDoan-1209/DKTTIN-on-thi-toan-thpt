let currentExam = null;
let currentMode = 'exam'; // 'exam' hoặc 'lesson'
let currentGrade = '10';
let timerInterval = null;
let secondsLeft = 0;

function renderMath() {
  if (window.renderMathInElement) {
    renderMathInElement(document.body, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ]
    });
  }
}

function switchTab(tabName) {
  clearInterval(timerInterval);
  document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('#main-nav .nav-btn').forEach(btn => btn.classList.remove('active'));

  const target = document.getElementById('view-' + tabName);
  if (target) target.classList.add('active');

  const tabMap = { home: 0, topics: 1, matrix: 2, exams: 3, periodic: 4, formulas: 5 };
  if (tabMap[tabName] !== undefined) {
    document.querySelectorAll('#main-nav .nav-btn')[tabMap[tabName]].classList.add('active');
  }
  renderMath();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* =========================================================
   CHỨC NĂNG ÔN TẬP 3 KHỐI LỚP THEO CHƯƠNG & BÀI HỌC
   ========================================================= */
function selectGrade(grade) {
  currentGrade = grade;
  document.querySelectorAll('.grade-btn').forEach(btn => {
    btn.classList.toggle('active', btn.textContent.includes(grade));
  });

  // Đổ danh sách chương của khối được chọn vào dropdown
  const gradeObj = LESSONS_DATA[grade];
  const selectEl = document.getElementById('chapter-select');
  selectEl.innerHTML = `<option value="ALL">Tất cả các chương (${gradeObj.gradeName})</option>`;
  gradeObj.chapters.forEach(ch => {
    selectEl.innerHTML += `<option value="${ch.chapterId}">${ch.chapterTitle}</option>`;
  });

  renderLessonsByGrade();
}

function renderLessonsByGrade() {
  const gradeObj = LESSONS_DATA[currentGrade];
  const selectedChapter = document.getElementById('chapter-select').value;
  const container = document.getElementById('chapters-container');
  container.innerHTML = '';

  gradeObj.chapters.forEach(ch => {
    if (selectedChapter !== 'ALL' && ch.chapterId !== selectedChapter) return;

    let lessonsHtml = '';
    ch.lessons.forEach(ls => {
      const totalQ = (ls.part1?.length || 0) + (ls.part2?.length || 0) + (ls.part3?.length || 0);
      const savedScore = localStorage.getItem('score_' + ls.lessonId);
      const statusBadge = savedScore
        ? `<span style="color: var(--green-ok); font-weight: 700;"> • ✓ Đã luyện (${savedScore}/10đ)</span>`
        : '';

      lessonsHtml += `
        <div class="lesson-item">
          <div class="lesson-info">
            <h4>${ls.title}</h4>
            <div class="lesson-meta">Thời gian: ${ls.durationMinutes} phút • Số câu luyện tập: ${totalQ} câu ${statusBadge}</div>
          </div>
          <button class="btn-primary" onclick="startLesson('${currentGrade}', '${ch.chapterId}', '${ls.lessonId}')">Học & Luyện tập</button>
        </div>
      `;
    });

    container.innerHTML += `
      <div class="chapter-block">
        <div class="chapter-header">${ch.chapterTitle}</div>
        <div>${lessonsHtml}</div>
      </div>
    `;
  });

  renderMath();
}

function startLesson(grade, chapterId, lessonId) {
  const gradeObj = LESSONS_DATA[grade];
  const chapter = gradeObj.chapters.find(c => c.chapterId === chapterId);
  const lesson = chapter?.lessons.find(l => l.lessonId === lessonId);
  if (!lesson) return;

  currentMode = 'lesson';
  currentExam = {
    id: lesson.lessonId,
    title: `${gradeObj.gradeName} • ${lesson.title}`,
    durationMinutes: lesson.durationMinutes,
    summary: lesson.summary,
    part1: lesson.part1 || [],
    part2: lesson.part2 || [],
    part3: lesson.part3 || []
  };

  openQuizWorkspace();
}

/* =========================================================
   CHỨC NĂNG ĐỀ THI THỬ & KHÔNG GIAN LÀM BÀI CHUNG
   ========================================================= */
function renderExamCards() {
  const container = document.getElementById('exam-list-container');
  container.innerHTML = '';
  Object.values(EXAMS).forEach(exam => {
    const savedScore = localStorage.getItem('score_' + exam.id);
    const scoreHtml = savedScore ? `<div class="score-pill">✓ Điểm lần làm gần nhất: ${savedScore} / 10</div>` : '';
    container.innerHTML += `
      <div class="exam-card">
        <div>
          <span class="exam-tag">${exam.tag}</span>
          <h3>${exam.title}</h3>
          <p class="exam-meta">Thời gian: ${exam.durationMinutes} phút • ${exam.desc}</p>
          ${scoreHtml}
        </div>
        <button class="btn-primary" onclick="startExam('${exam.id}')">Bắt đầu làm bài</button>
      </div>
    `;
  });
}

function startExam(examId) {
  currentMode = 'exam';
  currentExam = EXAMS[examId];
  if (!currentExam) return;
  openQuizWorkspace();
}

function openQuizWorkspace() {
  document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
  document.getElementById('view-quiz').classList.add('active');
  document.getElementById('quiz-title').textContent = currentExam.title;
  document.getElementById('quiz-subtitle').textContent = `Thời gian: ${currentExam.durationMinutes} phút • Nhấn "NỘP BÀI" để xem điểm và lời giải chi tiết`;
  document.getElementById('result-box').style.display = 'none';
  document.getElementById('btn-submit-exam').disabled = false;

  // Hiển thị khung tóm tắt lý thuyết nếu đang ở chế độ luyện từng bài học
  const theoryBox = document.getElementById('lesson-summary-box');
  if (currentMode === 'lesson' && currentExam.summary) {
    theoryBox.style.display = 'block';
    theoryBox.innerHTML = `<h4>KIẾN THỨC TRỌNG TÂM CẦN NHỚ</h4><div>${currentExam.summary}</div>`;
  } else {
    theoryBox.style.display = 'none';
  }

  const container = document.getElementById('quiz-questions-container');
  let html = '';

  if (currentExam.part1?.length) {
    html += `<div class="part-banner">PHẦN I. TRẮC NGHIỆM NHIỀU LỰA CHỌN (0,25 điểm / câu)</div>`;
    currentExam.part1.forEach((item, idx) => {
      const letters = ['A', 'B', 'C', 'D'];
      const imgTag = item.image ? `<img src="${item.image}" class="q-img" alt="Hình minh họa">` : '';
      html += `
        <div class="question-card" id="p1-card-${idx}">
          <div class="q-header">Câu ${idx + 1}:</div>
          <div class="q-stem">${item.q}${imgTag}</div>
          <div class="options-grid">
            ${item.options.map((opt, oIdx) => `
              <label class="opt-label" id="p1-${idx}-opt-${oIdx}">
                <input type="radio" name="p1_${idx}" value="${oIdx}">
                <span><strong>${letters[oIdx]}.</strong> ${opt}</span>
              </label>
            `).join('')}
          </div>
          <div class="explanation-box" id="p1-exp-${idx}"><strong>Lời giải:</strong> ${item.explain}</div>
        </div>
      `;
    });
  }

  if (currentExam.part2?.length) {
    html += `<div class="part-banner">PHẦN II. TRẮC NGHIỆM ĐÚNG / SAI (Tối đa 1,0 điểm / câu)</div>`;
    currentExam.part2.forEach((item, idx) => {
      const imgTag = item.image ? `<img src="${item.image}" class="q-img" alt="Hình minh họa">` : '';
      html += `
        <div class="question-card" id="p2-card-${idx}">
          <div class="q-header">Câu ${idx + 1} (Phần II):</div>
          <div class="q-stem">${item.q}${imgTag}</div>
          ${item.statements.map((st, sIdx) => `
            <div class="tf-row" id="p2-${idx}-st-${sIdx}">
              <div>${st.text}</div>
              <div class="tf-choices">
                <label><input type="radio" name="p2_${idx}_${sIdx}" value="true"> Đúng</label>
                <label><input type="radio" name="p2_${idx}_${sIdx}" value="false"> Sai</label>
              </div>
            </div>
          `).join('')}
          <div class="explanation-box" id="p2-exp-${idx}"><strong>Lời giải:</strong> ${item.explain}</div>
        </div>
      `;
    });
  }

  if (currentExam.part3?.length) {
    html += `<div class="part-banner">PHẦN III. TRẢ LỜI NGẮN (0,5 điểm / câu)</div>`;
    currentExam.part3.forEach((item, idx) => {
      const imgTag = item.image ? `<img src="${item.image}" class="q-img" alt="Hình minh họa">` : '';
      html += `
        <div class="question-card" id="p3-card-${idx}">
          <div class="q-header">Câu ${idx + 1} (Phần III):</div>
          <div class="q-stem">${item.q}${imgTag}</div>
          <div>
            <input type="text" class="short-input" id="p3-input-${idx}" placeholder="Nhập đáp số (VD: 10)">
          </div>
          <div class="explanation-box" id="p3-exp-${idx}">
            <strong>Đáp án chuẩn:</strong> ${item.answer} <br>
            <strong>Lời giải:</strong> ${item.explain}
          </div>
        </div>
      `;
    });
  }

  container.innerHTML = html;
  renderMath();
  startTimer(currentExam.durationMinutes * 60);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function exitQuiz() {
  if (currentMode === 'lesson') {
    switchTab('topics');
    renderLessonsByGrade();
  } else {
    switchTab('exams');
  }
}

function startTimer(totalSeconds) {
  clearInterval(timerInterval);
  secondsLeft = totalSeconds;
  updateTimerUI();
  timerInterval = setInterval(() => {
    secondsLeft--;
    updateTimerUI();
    if (secondsLeft <= 0) {
      clearInterval(timerInterval);
      submitExam();
    }
  }, 1000);
}

function updateTimerUI() {
  const m = Math.floor(secondsLeft / 60).toString().padStart(2, '0');
  const s = (secondsLeft % 60).toString().padStart(2, '0');
  document.getElementById('timer-display').textContent = `${m}:${s}`;
}

function submitExam() {
  clearInterval(timerInterval);
  document.getElementById('btn-submit-exam').disabled = true;
  let earned = 0;
  let maxScore = 0;

  currentExam.part1?.forEach((item, idx) => {
    maxScore += 0.25;
    const selected = document.querySelector(`input[name="p1_${idx}"]:checked`);
    const userVal = selected ? parseInt(selected.value, 10) : -1;
    document.getElementById(`p1-${idx}-opt-${item.answer}`).classList.add('correct');
    if (userVal === item.answer) {
      earned += 0.25;
    } else if (userVal !== -1) {
      document.getElementById(`p1-${idx}-opt-${userVal}`).classList.add('wrong');
    }
    document.getElementById(`p1-exp-${idx}`).style.display = 'block';
  });

  const tfScale = [0, 0.1, 0.25, 0.5, 1.0];
  currentExam.part2?.forEach((item, idx) => {
    maxScore += 1.0;
    let correctSub = 0;
    item.statements.forEach((st, sIdx) => {
      const sel = document.querySelector(`input[name="p2_${idx}_${sIdx}"]:checked`);
      const rowEl = document.getElementById(`p2-${idx}-st-${sIdx}`);
      if (sel && (sel.value === 'true') === st.isTrue) {
        correctSub++;
        rowEl.style.background = '#e6f6ed';
      } else {
        rowEl.style.background = '#fdecea';
      }
    });
    earned += tfScale[correctSub];
    document.getElementById(`p2-exp-${idx}`).style.display = 'block';
  });

  currentExam.part3?.forEach((item, idx) => {
    maxScore += 0.5;
    const inp = document.getElementById(`p3-input-${idx}`);
    const userAns = inp.value.trim().replace(',', '.');
    const stdAns = item.answer.trim().replace(',', '.');
    if (userAns !== '' && parseFloat(userAns) === parseFloat(stdAns)) {
      earned += 0.5;
      inp.style.borderColor = 'var(--green-ok)';
      inp.style.background = '#e6f6ed';
    } else {
      inp.style.borderColor = 'var(--red-err)';
      inp.style.background = '#fdecea';
    }
    document.getElementById(`p3-exp-${idx}`).style.display = 'block';
  });

  const finalScore = maxScore > 0 ? ((earned / maxScore) * 10).toFixed(2) : '0.00';
  localStorage.setItem('score_' + currentExam.id, finalScore);
  renderExamCards();

  const resBox = document.getElementById('result-box');
  resBox.style.display = 'block';
  resBox.innerHTML = `
    <h3 style="color: var(--green-ok); margin-bottom: 6px;">ĐÃ NỘP BÀI THÀNH CÔNG!</h3>
    <p style="font-size: 16px;">Điểm số của em: <strong style="font-size: 20px; color: var(--navy-btn);">${finalScore} / 10 điểm</strong>.</p>
    <p style="font-size: 13.5px; color: var(--text-muted); margin-top: 4px;">Em hãy kéo xuống dưới để xem đáp án đúng (tô xanh) và lời giải chi tiết từng câu nhé.</p>
  `;
  renderMath();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('DOMContentLoaded', () => {
  selectGrade('10');
  renderExamCards();
  renderMath();
});
