// 导航栏滚动效果
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// 移动端导航菜单切换
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// 点击导航链接后关闭移动端菜单
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// 平滑滚动导航
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80; // 考虑导航栏高度
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// 导航栏活动状态更新
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// 项目卡片悬停效果
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.opacity = '0.9';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.opacity = '1';
    });
});

// AI卡片悬停效果
document.querySelectorAll('.ai-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.opacity = '0.9';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.opacity = '1';
    });
});

// 概览卡片悬停效果
document.querySelectorAll('.overview-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.borderColor = '#e0e0e0';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.borderColor = '#f0f0f0';
    });
});

// 联系表单提交处理
const contactForm = document.querySelector('.contact-form form');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const formData = new FormData(this);
        const formObject = {};
        formData.forEach((value, key) => {
            formObject[key] = value;
        });
        
        // 这里可以添加实际的表单提交逻辑
        alert('感谢您的消息！我会尽快回复您。');
        
        // 重置表单
        this.reset();
    });
}

// 图片懒加载（为将来的真实图片准备）
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 添加页面加载动画
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.3s ease';
        document.body.style.opacity = '1';
    }, 100);
    
    // 初始化懒加载
    lazyLoadImages();
});

// 项目详情查看功能（为将来扩展准备）
document.querySelectorAll('.view-details').forEach(button => {
    button.addEventListener('click', function() {
        const projectCard = this.closest('.project-card');
        const projectTitle = projectCard.querySelector('h3').textContent;
        
        // 这里可以添加打开项目详情模态框的逻辑
        alert(`即将查看项目详情：${projectTitle}`);
    });
});

// AI项目链接点击处理
document.querySelectorAll('.ai-link').forEach(link => {
    link.addEventListener('click', function(e) {
        // 如果链接是 #，阻止默认行为并显示提示
        if (this.getAttribute('href') === '#') {
            e.preventDefault();
            const agentName = this.closest('.ai-card').querySelector('h3').textContent;
            alert(`${agentName} 的链接将在您提供实际链接后更新。`);
        }
    });
});

// 响应式处理
function handleResize() {
    const width = window.innerWidth;
    
    if (width <= 768) {
        // 移动端特殊处理
        document.querySelectorAll('.project-card, .ai-card').forEach(card => {
            card.style.margin = '0 10px';
        });
    } else {
        // 桌面端恢复
        document.querySelectorAll('.project-card, .ai-card').forEach(card => {
            card.style.margin = '0';
        });
    }
}

window.addEventListener('resize', handleResize);
handleResize(); // 初始化

// 键盘导航支持
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // 关闭移动端菜单
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// 提供内容替换辅助函数（为将来使用）
window.replaceContent = {
    // 替换项目信息
    updateProject: function(index, data) {
        const projectCards = document.querySelectorAll('.project-card');
        if (projectCards[index]) {
            const card = projectCards[index];
            card.querySelector('h3').textContent = data.title || '项目名称';
            card.querySelector('.project-type').textContent = data.type || '项目类型';
            card.querySelector('.project-description').textContent = data.description || '项目描述';
            
            // 更新标签
            const tagsContainer = card.querySelector('.project-tags');
            tagsContainer.innerHTML = '';
            (data.tags || []).forEach(tag => {
                const tagElement = document.createElement('span');
                tagElement.className = 'tag';
                tagElement.textContent = tag;
                tagsContainer.appendChild(tagElement);
            });
        }
    },
    
    // 替换AI项目信息
    updateAIProject: function(index, data) {
        const aiCards = document.querySelectorAll('.ai-card');
        if (aiCards[index]) {
            const card = aiCards[index];
            card.querySelector('h3').textContent = data.title || 'Agent名称';
            card.querySelector('.ai-platform').textContent = data.platform || 'AI平台';
            card.querySelector('.ai-description').textContent = data.description || 'Agent描述';
            card.querySelector('.ai-link').href = data.link || '#';
            
            // 更新特性
            const featuresContainer = card.querySelector('.ai-features');
            featuresContainer.innerHTML = '';
            (data.features || []).forEach(feature => {
                const featureElement = document.createElement('span');
                featureElement.className = 'feature';
                featureElement.textContent = feature;
                featuresContainer.appendChild(featureElement);
            });
        }
    },
    
    // 替换个人信息
    updatePersonalInfo: function(data) {
        if (data.name) {
            document.querySelector('.logo h2').textContent = data.name;
            document.querySelector('.footer-text p').textContent = `© 2025 ${data.name}. 保留所有权利.`;
        }
        if (data.title) {
            document.querySelector('.hero-title').textContent = data.title;
        }
        if (data.subtitle) {
            document.querySelector('.hero-subtitle').textContent = data.subtitle;
        }
    },
    
    // 替换联系信息
    updateContactInfo: function(data) {
        const contactItems = document.querySelectorAll('.contact-item');
        if (data.email && contactItems[0]) {
            contactItems[0].querySelector('p').textContent = data.email;
        }
        if (data.phone && contactItems[1]) {
            contactItems[1].querySelector('p').textContent = data.phone;
        }
        if (data.location && contactItems[2]) {
            contactItems[2].querySelector('p').textContent = data.location;
        }
        if (data.linkedin && contactItems[3]) {
            contactItems[3].querySelector('p').textContent = data.linkedin;
        }
    }
};

// 控制台提示信息
console.log('🎨 个人作品集网站已加载完成！');
console.log('📝 您可以使用 window.replaceContent 对象中的方法来更新网站内容。');
console.log('🔧 例如：window.replaceContent.updatePersonalInfo({name: "您的姓名", title: "您的标题"});');