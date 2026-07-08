// 标签切换
document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        // 移除所有active
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        // 添加active
        tab.classList.add('active');

        // 获取目标tab
        const targetTab = tab.dataset.tab;

        // 隐藏所有section
        document.querySelectorAll('.content-section').forEach(section => {
            if (!section.classList.contains('featured')) {
                section.style.display = 'none';
            }
        });

        // 显示目标section
        const targetSection = document.getElementById(targetTab);
        if (targetSection) {
            targetSection.style.display = 'block';
        }
    });
});

// 搜索功能
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();

    // 获取所有可搜索的元素
    const cards = document.querySelectorAll('.card, .method-card, .brand-card');

    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        const keywords = card.dataset.keywords ? card.dataset.keywords.toLowerCase() : '';

        if (text.includes(searchTerm) || keywords.includes(searchTerm)) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });

    // 如果有搜索内容，显示所有section
    if (searchTerm) {
        document.querySelectorAll('.content-section').forEach(section => {
            section.style.display = 'block';
        });
    }
});

// 卡片点击效果
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        // 这里可以添加点击后的操作，比如跳转到详情页
        console.log('点击了卡片:', card.querySelector('h3').textContent);
    });
});

// 页面加载完成
document.addEventListener('DOMContentLoaded', () => {
    console.log('📚 MGCC知识库加载完成');
});
