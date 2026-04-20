import { tripData, statsData, tipsData } from './data.js';

// 渲染统计卡片
function renderStats() {
    const container = document.getElementById('stats-cards');
    container.innerHTML = statsData.map(stat => `
        <div class="stat-card reveal">
            <div class="stat-icon">${stat.icon}</div>
            <div class="stat-value">${stat.value}</div>
            <div class="stat-label">${stat.label}</div>
        </div>
    `).join('');
}

// 渲染日期导航
function renderDayNav() {
    const container = document.getElementById('day-nav');
    container.innerHTML = tripData.map((day, i) => `
        <a href="#day-${i + 1}" class="day-nav-btn" data-day="${i + 1}">
            <span class="font-bold">${day.day}</span>
            <span class="hidden md:inline">${day.date.split('（')[0]}</span>
        </a>
    `).join('');
}

// 渲染时间线
function renderTimeline(timeline) {
    return timeline.map(item => `
        <div class="timeline-item">
            <div class="timeline-dot"></div>
            <div class="timeline-time">${item.time}</div>
            <div class="timeline-content">${item.content}</div>
        </div>
    `).join('');
}

// 渲染景点卡片
function renderSpotCards(spots) {
    return spots.map(spot => `
        <div class="spot-card reveal">
            <div class="spot-img">
                <img src="${spot.img}" alt="${spot.name}" loading="lazy">
                <span class="spot-tag ${spot.tagClass}">${spot.tag}</span>
            </div>
            <div class="spot-body">
                <h4 class="spot-title">${spot.name}</h4>
                <p class="spot-desc">${spot.desc}</p>
            </div>
        </div>
    `).join('');
}

// 渲染美食标签
function renderFoodTags(foods) {
    if (!foods || foods.length === 0) return '';
    return `
        <div class="mt-6 reveal">
            <h4 class="text-sm font-semibold text-gray-500 mb-3 flex items-center gap-2">
                <i class="ri-restaurant-line text-red-500"></i> 推荐美食
            </h4>
            <div class="flex flex-wrap gap-2">
                ${foods.map(f => `<span class="food-tag"><i class="ri-fire-line"></i>${f}</span>`).join('')}
            </div>
        </div>
    `;
}

// 渲染每日行程
function renderItinerary() {
    const container = document.getElementById('itinerary');
    container.innerHTML = tripData.map((day, i) => `
        <section id="day-${i + 1}" class="day-section">
            <div class="max-w-6xl mx-auto px-4">
                <!-- 日期头部 -->
                <div class="day-header reveal">
                    <div class="day-badge ${day.badgeClass}">${day.day}</div>
                    <div>
                        <h3 class="text-2xl md:text-3xl font-bold text-gray-900">${day.title}</h3>
                        <p class="text-gray-500 text-sm mt-1">${day.date} · ${day.theme}</p>
                    </div>
                </div>

                <!-- 路线与驾驶信息 -->
                <div class="flex flex-wrap items-center gap-3 mb-8 reveal">
                    <div class="day-route">
                        <i class="ri-route-line text-purple-500"></i>
                        <span>${day.route}</span>
                    </div>
                    <div class="drive-info">
                        <i class="${day.driveIcon}"></i>
                        <span>${day.driveInfo}</span>
                    </div>
                </div>

                <!-- 主体内容：左侧时间线 + 右侧景点 -->
                <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <!-- 左侧：时间线 -->
                    <div class="lg:col-span-4">
                        <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 reveal">
                            <h4 class="text-sm font-semibold text-gray-500 mb-4 flex items-center gap-2">
                                <i class="ri-time-line text-purple-500"></i> 行程安排
                            </h4>
                            ${renderTimeline(day.timeline)}
                        </div>
                        ${day.hotel ? `
                        <div class="hotel-info reveal">
                            <i class="ri-hotel-line text-blue-500 text-lg"></i>
                            <span><strong>住宿：</strong>${day.hotel}</span>
                        </div>
                        ` : ''}
                        ${renderFoodTags(day.foods)}
                    </div>

                    <!-- 右侧：景点卡片 -->
                    <div class="lg:col-span-8">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                            ${renderSpotCards(day.spots)}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    `).join('');
}

// 渲染贴士
function renderTips() {
    const container = document.getElementById('tips-cards');
    container.innerHTML = tipsData.map(tip => `
        <div class="tip-card reveal">
            <div class="tip-icon">${tip.icon}</div>
            <h4 class="tip-title">${tip.title}</h4>
            <p class="tip-content">${tip.content}</p>
        </div>
    `).join('');
}

// 滚动动画观察器
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });
}

// 回到顶部按钮
function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            btn.style.opacity = '1';
            btn.style.pointerEvents = 'auto';
        } else {
            btn.style.opacity = '0';
            btn.style.pointerEvents = 'none';
        }
    });
    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// 日期导航高亮
function initNavHighlight() {
    const sections = document.querySelectorAll('.day-section');
    const navBtns = document.querySelectorAll('.day-nav-btn');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const dayNum = entry.target.id.replace('day-', '');
                navBtns.forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.day === dayNum);
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-100px 0px -50% 0px'
    });

    sections.forEach(section => observer.observe(section));
}

// 平滑滚动
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
}

// 视差效果
function initParallax() {
    const hero = document.querySelector('.hero-bg img');
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (scrolled < window.innerHeight) {
            hero.style.transform = `translateY(${scrolled * 0.3}px) scale(1.05)`;
        }
    });
}

// 初始化
function init() {
    renderStats();
    renderDayNav();
    renderItinerary();
    renderTips();

    // 等待DOM更新后初始化交互
    requestAnimationFrame(() => {
        initScrollAnimations();
        initBackToTop();
        initNavHighlight();
        initSmoothScroll();
        initParallax();
    });
}

// 页面加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
