// Bino WhatsApp Search Assistant Demo
// Interactive chat functionality

class BinoChatDemo {
    constructor() {
        this.chatArea = document.getElementById('chatArea');
        this.messageInput = document.getElementById('messageInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.typingIndicator = document.getElementById('typingIndicator');
        this.exampleCards = document.querySelectorAll('.example-card');

        this.responses = {
            "find a 24/7 plumber near koramangala, bangalore": {
                message: "🔧 Found 5 verified plumbers near Koramangala:\n\n1. **Quick Fix Plumbing** ⭐ 4.8/5\n📍 100m away • Open 24/7\n📞 +91-XXXXX-XXXXX\n\n2. **Rapid Repairs** ⭐ 4.6/5\n📍 250m away • Emergency service\n📞 +91-XXXXX-XXXXX\n\n3. **City Plumbers** ⭐ 4.7/5\n📍 500m away • 24/7 available\n📞 +91-XXXXX-XXXXX\n\nAll verified & reviewed! Need contact details?",
                delay: 2000
            },
            "best italian restaurants in downtown mumbai": {
                message: "🍝 Here are Mumbai's top Italian restaurants:\n\n1. **Trishna** ⭐ 4.9/5\n📍 Colaba • Italian-Indian fusion\n💰 ₹₹₹ • Reservations recommended\n\n2. **Olive Bar & Kitchen** ⭐ 4.7/5\n📍 Bandra • Authentic Italian\n💰 ₹₹₹ • Great ambiance\n\n3. **Amadeus** ⭐ 4.6/5\n📍 Fort • Classic Italian dishes\n💰 ₹₹ • Family-friendly\n\nWant menus or booking info?",
                delay: 2500
            },
            "graphic designers for hire in delhi": {
                message: "🎨 Found skilled graphic designers in Delhi:\n\n1. **Creative Studio Pro** ⭐ 4.9/5\n👨‍💻 Portfolio: Logo, Branding, Web Design\n💰 Starting ₹15,000/project\n📧 Available for consultation\n\n2. **Design Monks** ⭐ 4.8/5\n👩‍💻 Specializes in: Digital Marketing Design\n💰 ₹800/hour • Fast turnaround\n\n3. **Pixel Perfect** ⭐ 4.7/5\n🎯 Expert in: Print & Digital Design\n💰 ₹1,200/hour • 5+ years exp\n\nNeed portfolios or contact details?",
                delay: 2200
            },
            "dentists accepting new patients in chennai": {
                message: "🦷 Found dentists accepting new patients:\n\n1. **Chennai Dental Care** ⭐ 4.8/5\n📍 T. Nagar • General & Cosmetic\n🗓️ Next available: Tomorrow 2 PM\n📞 Book online or call\n\n2. **Smile Clinic** ⭐ 4.7/5\n📍 Anna Nagar • Family dentistry\n🗓️ Same-day appointments available\n💳 Insurance accepted\n\n3. **Advanced Dental** ⭐ 4.9/5\n📍 Velachery • Specialist treatments\n🗓️ New patient slots open\n\nWant to book an appointment?",
                delay: 2300
            },
            "flight deals from bangalore to dubai next month": {
                message: "✈️ Great flight deals BLR → DXB next month:\n\n**Best Deals Found:**\n🏷️ **₹18,499** - IndiGo (Direct)\nDep: 15 Mar, 6:30 AM\nArr: 15 Mar, 9:45 AM\n\n🏷️ **₹22,300** - Emirates (Direct)\nDep: 20 Mar, 3:10 AM\nArr: 20 Mar, 6:25 AM\n\n🏷️ **₹16,999** - Air India (1 stop)\nDep: 25 Mar, 11:45 PM\nArr: 26 Mar, 8:30 AM\n\nPrices include taxes. Ready to book?",
                delay: 2800
            },
            "mba colleges in pune with evening classes": {
                message: "🎓 MBA colleges in Pune with evening programs:\n\n1. **Symbiosis Institute (SIBM)** ⭐ 4.8/5\n📚 Executive MBA • Weekend classes\n💰 ₹12.5L fees • AICTE approved\n📅 Admission open\n\n2. **MIT World Peace University** ⭐ 4.6/5\n📚 Part-time MBA • Evening batches\n💰 ₹4.5L fees • Working professionals\n📅 Applications closing soon\n\n3. **Bharati Vidyapeeth** ⭐ 4.4/5\n📚 Distance MBA • Weekend classes\n💰 ₹1.8L fees • UGC recognized\n\nNeed admission requirements?",
                delay: 2600
            }
        };

        this.init();
    }

    init() {
        this.bindEvents();
        this.startPeriodicAnimations();
        this.addAccessibilityFeatures();
    }

    bindEvents() {
        this.sendBtn.addEventListener('click', () => this.sendMessage());

        this.messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendMessage();
        });

        this.exampleCards.forEach(card => {
            card.addEventListener('click', () => {
                const query = card.getAttribute('data-query');
                this.messageInput.value = query;
                this.sendMessage();
                this.scrollToChat();

                if (window.analytics) {
                    analytics.trackExampleClick(query);
                }
            });
        });

        this.messageInput.addEventListener('focus', () => {
            this.messageInput.parentElement.style.borderColor = '#25D366';
        });

        this.messageInput.addEventListener('blur', () => {
            this.messageInput.parentElement.style.borderColor = 'transparent';
        });
    }

    addMessage(text, isUser = false) {
        const message = document.createElement('div');
        message.className = `message ${isUser ? 'user-message' : 'bino-message'}`;
        message.innerHTML = this.formatMessage(text);
        message.style.opacity = '0';
        message.style.transform = 'translateX(20px)';

        this.chatArea.appendChild(message);
        this.scrollChatToBottom();

        setTimeout(() => {
            message.style.opacity = '1';
            message.style.transform = 'translateX(0)';
        }, 100);
    }

    formatMessage(text) {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>')
            .replace(/(₹[\d,]+)/g, '<span style="color: #25D366; font-weight: 600;">$1</span>')
            .replace(/(⭐ [\d.]+\/5)/g, '<span style="color: #FFD700; font-weight: 600;">$1</span>');
    }

    showTyping() {
        if (!this.typingIndicator.parentElement) {
            const indicatorClone = this.typingIndicator.cloneNode(true);
            indicatorClone.style.display = 'block';
            this.chatArea.appendChild(indicatorClone);
        }
        this.scrollChatToBottom();
    }

    hideTyping() {
        const indicator = this.chatArea.querySelector('#typingIndicator');
        if (indicator) indicator.remove();
    }

    scrollChatToBottom() {
        this.chatArea.scrollTop = this.chatArea.scrollHeight;
    }

    scrollToChat() {
        const demoSection = document.querySelector('.demo-section');
        if (demoSection) {
            demoSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    sendMessage() {
        const query = this.messageInput.value.trim().toLowerCase();
        if (!query) return;

        this.addMessage(this.messageInput.value, true);
        this.messageInput.value = '';

        this.showTyping();

        if (window.analytics) {
            analytics.trackSearch(query);
        }

        const response = this.responses[query] || {
            message: "🤖 That's a great search query! In the real Bino app, I would provide you with instant, verified results for that search.\n\n📱 Try messaging the actual Bino on WhatsApp to see the magic happen!\n\nOr try one of the example searches above to see how I work! 😊",
            delay: 1500
        };

        setTimeout(() => {
            this.hideTyping();
            this.addMessage(response.message);
        }, response.delay);
    }

    startPeriodicAnimations() {
        setInterval(() => {
            if (!this.exampleCards.length) return;
            const randomCard = this.exampleCards[Math.floor(Math.random() * this.exampleCards.length)];
            randomCard.style.transform = 'scale(1.02) translateY(-2px)';
            randomCard.style.boxShadow = '0 8px 25px rgba(37, 211, 102, 0.3)';
            setTimeout(() => {
                randomCard.style.transform = '';
                randomCard.style.boxShadow = '';
            }, 300);
        }, 4000);
    }

    addAccessibilityFeatures() {
        this.messageInput.setAttribute('aria-label', 'Type your search query here');
        this.sendBtn.setAttribute('aria-label', 'Send message');

        this.exampleCards.forEach((card) => {
            card.setAttribute('tabindex', '0');
            card.setAttribute('role', 'button');
            card.setAttribute('aria-label', `Try example search: ${card.textContent.trim()}`);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    card.click();
                }
            });
        });
    }
}

class BinoAnalytics {
    constructor() {
        this.events = [];
        this.startTime = Date.now();
    }

    trackEvent(eventName, data = {}) {
        this.events.push({
            event: eventName,
            timestamp: Date.now(),
            data
        });
        console.log(`📊 Event tracked: ${eventName}`, data);
    }

    trackSearch(query) {
        this.trackEvent('search_attempted', { query });
    }

    trackExampleClick(example) {
        this.trackEvent('example_clicked', { example });
    }

    trackShareClick(platform) {
        this.trackEvent('share_clicked', { platform });
    }

    trackTimeOnSite() {
        const duration = Date.now() - this.startTime;
        this.trackEvent('time_on_site', { duration });
    }
}

class BinoSharing {
    constructor() {
        this.bindShareEvents();
    }

    bindShareEvents() {
        const shareButtons = document.querySelectorAll('.share-btn');
        shareButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const platform = this.getPlatform(btn.className);
                if (window.analytics) {
                    analytics.trackShareClick(platform);
                }
                btn.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    btn.style.transform = '';
                }, 150);
            });
        });
    }

    getPlatform(className) {
        if (className.includes('whatsapp')) return 'whatsapp';
        if (className.includes('twitter')) return 'twitter';
        if (className.includes('linkedin')) return 'linkedin';
        return 'unknown';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.analytics = new BinoAnalytics();
    window.binoChatDemo = new BinoChatDemo();
    window.binoSharing = new BinoSharing();

    analytics.trackEvent('page_loaded', {
        userAgent: navigator.userAgent,
        viewport: `${window.innerWidth}x${window.innerHeight}`
    });

    window.addEventListener('beforeunload', () => {
        analytics.trackTimeOnSite();
    });

    const container = document.querySelector('.container');
    if (container) {
        container.style.opacity = '0';
        container.style.transform = 'translateY(20px)';
        setTimeout(() => {
            container.style.transition = 'all 0.8s ease-out';
            container.style.opacity = '1';
            container.style.transform = 'translateY(0)';
        }, 100);
    }
});

const utils = {
    formatNumber(num) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            minimumFractionDigits: 0
        }).format(num);
    },

    debounce(func, wait) {
        let timeout;
        return function (...args) {
            clearTimeout(timeout);
            timeout = setTimeout(() => func(...args), wait);
        };
    },

    isMobile() {
        return window.innerWidth <= 768;
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BinoChatDemo, BinoAnalytics, BinoSharing, utils };
}
