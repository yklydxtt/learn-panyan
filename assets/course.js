/* ============================================================
   攀岩课程 · 共享脚本
   提供测验组件的交互逻辑，所有课程页面统一引用。
   ============================================================ */

/**
 * 初始化页面上所有 .quiz 组件：
 * 点击选项后立即给出对/错反馈，并显示解释。
 */
function initQuizzes() {
  document.querySelectorAll('.quiz').forEach((quiz) => {
    const options = quiz.querySelectorAll('.quiz-option');
    const feedback = quiz.querySelector('.quiz-feedback');
    if (!options.length || !feedback) return;

    options.forEach((opt) => {
      opt.addEventListener('click', () => {
        // 已回答则锁定
        if (quiz.dataset.answered === 'true') return;
        quiz.dataset.answered = 'true';

        const isCorrect = opt.dataset.correct === 'true';
        options.forEach((o) => {
          o.disabled = true;
          if (o.dataset.correct === 'true') o.classList.add('correct');
        });
        if (!isCorrect) opt.classList.add('wrong');

        feedback.textContent = isCorrect
          ? feedback.dataset.okText
          : feedback.dataset.noText;
        feedback.classList.add('show', isCorrect ? 'ok' : 'no');
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', initQuizzes);
