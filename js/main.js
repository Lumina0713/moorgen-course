/**
 * 4#灯光设计气泡培训 - 静态演示网站
 * 所有交互功能均为演示展示，不收集任何个人信息
 */

// === 页面导航 ===
document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initMobileMenu();
});

function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetPage = this.getAttribute('data-page');

            // 更新导航状态
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            // 切换页面
            pages.forEach(page => {
                page.classList.remove('active');
                if (page.id === 'page-' + targetPage) {
                    page.classList.add('active');
                }
            });

            // 关闭移动端菜单
            const navMenu = document.querySelector('.nav-menu');
            if (navMenu) navMenu.classList.remove('show');
        });
    });
}

function initMobileMenu() {
    const toggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');

    if (toggle && navMenu) {
        toggle.addEventListener('click', function() {
            navMenu.classList.toggle('show');
        });
    }
}

// === 演示功能提示 ===
function showDemoAlert(featureName) {
    const modal = document.getElementById('demoModal');
    const title = document.getElementById('modalTitle');
    const text = document.getElementById('modalText');

    title.textContent = '演示功能提示';
    text.textContent = '【' + featureName + '】为演示展示功能。本平台为静态演示版本，所有账户、进度、管理功能均为模拟，不涉及真实数据处理，不会收集任何个人信息。';

    modal.classList.add('show');
}

function closeModal() {
    const modal = document.getElementById('demoModal');
    modal.classList.remove('show');
}

// 点击弹窗外部关闭
document.addEventListener('click', function(e) {
    const modal = document.getElementById('demoModal');
    if (e.target === modal) {
        closeModal();
    }
});

// === 模拟考试功能（演示） ===
function submitQuiz() {
    const answers = {
        q1: 'C',  // 3000K属于暖白光
        q2: 'B',  // DMX512主要用于舞台灯光控制
        q3: 'B'   // 气泡空间灯光核心特点是柔和漫射光效
    };

    let score = 0;
    let total = 3;
    let details = [];

    for (let key in answers) {
        const selected = document.querySelector('input[name="' + key + '"]:checked');
        if (selected) {
            if (selected.value === answers[key]) {
                score++;
                details.push('✓ 正确');
            } else {
                details.push('✗ 错误（正确答案：' + answers[key] + '）');
            }
        } else {
            details.push('○ 未作答（正确答案：' + answers[key] + '）');
        }
    }

    const percentage = Math.round((score / total) * 100);
    const resultDiv = document.getElementById('quizResult');
    const scoreDisplay = document.getElementById('scoreDisplay');

    let comment = '';
    if (percentage >= 60) {
        comment = '🎉 恭喜！成绩合格！';
    } else {
        comment = '📖 继续加油，建议复习相关课程后再次尝试。';
    }

    scoreDisplay.innerHTML = comment +
        '&lt;br&gt;&lt;br&gt;得分：' + score + '/' + total + '（' + percentage + '分）' +
        '&lt;br&gt;&lt;br&gt;' + details.join('&lt;br&gt;') +
        '&lt;br&gt;&lt;br&gt;&lt;em&gt;注意：此为演示测试，不会记录真实成绩。&lt;/em&gt;';

    resultDiv.style.display = 'block';
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}

function resetQuiz() {
    const radios = document.querySelectorAll('.quiz-option input[type="radio"]');
    radios.forEach(radio => radio.checked = false);

    const resultDiv = document.getElementById('quizResult');
    resultDiv.style.display = 'none';
}

// === 管理后台标签切换（演示） ===
function showAdminTab(tabName) {
    // 更新菜单状态
    const menuItems = document.querySelectorAll('.admin-menu li');
    menuItems.forEach(item => item.classList.remove('active'));
    event.target.classList.add('active');

    // 切换内容标签
    const tabs = document.querySelectorAll('.admin-tab');
    tabs.forEach(tab => tab.classList.remove('active'));

    const targetTab = document.getElementById('admin-' + tabName);
    if (targetTab) {
        targetTab.classList.add('active');
    }
}

// === 知识图谱交互（演示） ===
document.addEventListener('DOMContentLoaded', function() {
    const branches = document.querySelectorAll('.knowledge-branch');
    branches.forEach(branch => {
        branch.addEventListener('click', function() {
            showDemoAlert('知识图谱节点');
        });
        branch.style.cursor = 'pointer';
    });
});
