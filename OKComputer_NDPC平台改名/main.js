// Data Protection Platform - Main JavaScript
class DataProtectionPlatform {
    constructor() {
        this.currentRole = 'dpo';
        this.currentLanguage = 'en';
        this.chatOpen = false;
        this.notifications = [];
        this.aiResponses = [
            "I've analyzed your ROPA records and found 3 potential compliance issues.",
            "Would you like me to generate a compliance report for the marketing department?",
            "I recommend implementing additional encryption for customer data storage.",
            "Your data retention policy needs updating to meet GDPR requirements.",
            "I've detected unusual access patterns in your user logs."
        ];
        
        this.translations = {
            en: {
                heroTitle: "NDPC Secure Data Protection Compliance",
                heroSubtitle: "AI-powered platform for comprehensive GDPR compliance management",
                dashboard: "Dashboard",
                ropa: "ROPA",
                breaches: "Breaches",
                analytics: "Analytics",
                reports: "Reports",
                settings: "Settings",
                totalRopa: "Total ROPA Records",
                activeBreaches: "Active Breaches",
                complianceScore: "Compliance Score",
                aiInsights: "AI Insights",
                vulnerabilityDetection: "AI Vulnerability Detection",
                recentActivity: "Recent Activity",
                yourRopa: "Your ROPA Records",
                uploadRopa: "Upload ROPA",
                viewAiAnalysis: "View AI Analysis",
                dataProtectionResources: "Data Protection Resources",
                privacyPolicy: "Privacy Policy",
                dataRights: "Data Rights",
                reportConcern: "Report Concern",
                dataRequest: "Data Request",
                recentUpdates: "Recent Updates"
            },
            fr: {
                heroTitle: "Conformité de Protection des Données Sécurisée",
                heroSubtitle: "Plateforme alimentée par l'IA pour une gestion complète de la conformité GDPR",
                dashboard: "Tableau de Bord",
                ropa: "ROPA",
                breaches: "Violations",
                analytics: "Analytiques",
                reports: "Rapports",
                settings: "Paramètres",
                totalRopa: "Enregistrements ROPA",
                activeBreaches: "Violations Actives",
                complianceScore: "Score de Conformité",
                aiInsights: "Insights IA",
                vulnerabilityDetection: "Détection de Vulnérabilités IA",
                recentActivity: "Activité Récente",
                yourRopa: "Vos Enregistrements ROPA",
                uploadRopa: "Télécharger ROPA",
                viewAiAnalysis: "Voir l'Analyse IA",
                dataProtectionResources: "Ressources de Protection des Données",
                privacyPolicy: "Politique de Confidentialité",
                dataRights: "Droits des Données",
                reportConcern: "Signaler un Problème",
                dataRequest: "Demande de Données",
                recentUpdates: "Mises à Jour Récentes"
            },
            es: {
                heroTitle: "Cumplimiento de Protección de Datos Seguro",
                heroSubtitle: "Plataforma impulsada por IA para gestión integral del cumplimiento GDPR",
                dashboard: "Panel de Control",
                ropa: "ROPA",
                breaches: "Violaciones",
                analytics: "Analíticas",
                reports: "Informes",
                settings: "Configuración",
                totalRopa: "Registros ROPA",
                activeBreaches: "Violaciones Activas",
                complianceScore: "Puntuación de Cumplimiento",
                aiInsights: "Insights de IA",
                vulnerabilityDetection: "Detección de Vulnerabilidades IA",
                recentActivity: "Actividad Reciente",
                yourRopa: "Tus Registros ROPA",
                uploadRopa: "Cargar ROPA",
                viewAiAnalysis: "Ver Análisis IA",
                dataProtectionResources: "Recursos de Protección de Datos",
                privacyPolicy: "Política de Privacidad",
                dataRights: "Derechos de Datos",
                reportConcern: "Reportar Problema",
                dataRequest: "Solicitud de Datos",
                recentUpdates: "Actualizaciones Recientes"
            },
            ar: {
                heroTitle: "امتثال حماية البيانات الآمن",
                heroSubtitle: "منصة مدعومة بالذكاء الاصطناعي لإدارة امتثال GDPR الشامل",
                dashboard: "لوحة التحكم",
                ropa: "ROPA",
                breaches: "الاختراقات",
                analytics: "التحليلات",
                reports: "التقارير",
                settings: "الإعدادات",
                totalRopa: "سجلات ROPA",
                activeBreaches: "اختراقات نشطة",
                complianceScore: "نقطة الامتثال",
                aiInsights: "رؤى الذكاء الاصطناعي",
                vulnerabilityDetection: "كشف الثغرات بالذكاء الاصطناعي",
                recentActivity: "النشاط الأخير",
                yourRopa: "سجلات ROPA الخاصة بك",
                uploadRopa: "تحميل ROPA",
                viewAiAnalysis: "عرض تحليل الذكاء الاصطناعي",
                dataProtectionResources: "موارد حماية البيانات",
                privacyPolicy: "سياسة الخصوصية",
                dataRights: "حقوق البيانات",
                reportConcern: "الإبلاغ عن مشكلة",
                dataRequest: "طلب البيانات",
                recentUpdates: "التحديثات الأخيرة"
            }
        };

        this.userProfiles = {
            dpo: {
                name: "Sarah Johnson",
                role: "Data Protection Officer",
                avatar: "resources/user-avatars/dpo-avatar.png"
            },
            department: {
                name: "Michael Chen",
                role: "Marketing Manager",
                avatar: "resources/user-avatars/dept-avatar.png"
            },
            user: {
                name: "Emma Davis",
                role: "Employee",
                avatar: "resources/user-avatars/user-avatar.png"
            }
        };

        this.init();
    }

    init() {
        this.bindEvents();
        this.initAnimations();
        this.startAISimulation();
        this.updateDashboard();
        this.initChatbot();
    }

    bindEvents() {
        // Sidebar toggle
        const sidebarToggle = document.getElementById('sidebarToggle');
        const sidebar = document.getElementById('sidebar');
        
        if (sidebarToggle) {
            sidebarToggle.addEventListener('click', () => {
                sidebar.classList.toggle('sidebar-expanded');
                sidebar.classList.toggle('sidebar-collapsed');
            });
        }

        // Role switcher
        const roleSwitcher = document.getElementById('roleSwitcher');
        if (roleSwitcher) {
            roleSwitcher.addEventListener('change', (e) => {
                this.switchRole(e.target.value);
            });
        }

        // Language selector
        const languageSelect = document.getElementById('languageSelect');
        if (languageSelect) {
            languageSelect.addEventListener('change', (e) => {
                this.switchLanguage(e.target.value);
            });
        }

        // Notification button
        const notificationBtn = document.getElementById('notificationBtn');
        const notificationPanel = document.getElementById('notificationPanel');
        
        if (notificationBtn) {
            notificationBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                notificationPanel.classList.toggle('hidden');
            });
        }

        // Close notification panel when clicking outside
        document.addEventListener('click', (e) => {
            if (notificationPanel && !notificationPanel.contains(e.target) && !notificationBtn.contains(e.target)) {
                notificationPanel.classList.add('hidden');
            }
        });

        // Chat functionality
        const openChat = document.getElementById('openChat');
        const closeChat = document.getElementById('closeChat');
        const chatWidget = document.getElementById('chatWidget');
        const sendMessage = document.getElementById('sendMessage');
        const chatInput = document.getElementById('chatInput');

        if (openChat) {
            openChat.addEventListener('click', () => {
                chatWidget.classList.remove('hidden');
                openChat.classList.add('hidden');
                this.chatOpen = true;
            });
        }

        if (closeChat) {
            closeChat.addEventListener('click', () => {
                chatWidget.classList.add('hidden');
                openChat.classList.remove('hidden');
                this.chatOpen = false;
            });
        }

        if (sendMessage && chatInput) {
            sendMessage.addEventListener('click', () => this.sendChatMessage());
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendChatMessage();
                }
            });
        }

        // Quick action buttons
        this.bindQuickActions();
    }

    bindQuickActions() {
        // Add event listeners for quick action buttons
        document.querySelectorAll('button').forEach(button => {
            if (button.textContent.includes('Upload ROPA') || button.textContent.includes('View AI Analysis')) {
                button.addEventListener('click', () => {
                    this.showComingSoon();
                });
            }
        });
    }

    showComingSoon() {
        // Create and show a temporary notification
        const notification = document.createElement('div');
        notification.className = 'fixed top-20 right-6 bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg z-50';
        notification.textContent = 'Feature coming soon!';
        document.body.appendChild(notification);

        // Animate in
        anime({
            targets: notification,
            translateX: [300, 0],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutCubic'
        });

        // Remove after 3 seconds
        setTimeout(() => {
            anime({
                targets: notification,
                translateX: [0, 300],
                opacity: [1, 0],
                duration: 300,
                easing: 'easeInCubic',
                complete: () => {
                    document.body.removeChild(notification);
                }
            });
        }, 3000);
    }

    initAnimations() {
        // Animate hero text
        const heroTitle = document.getElementById('heroTitle');
        if (heroTitle) {
            anime({
                targets: heroTitle,
                opacity: [0, 1],
                translateY: [30, 0],
                duration: 1000,
                delay: 500,
                easing: 'easeOutCubic'
            });
        }

        // Animate cards on load
        const cards = document.querySelectorAll('.card-hover');
        if (cards.length > 0) {
            anime({
                targets: cards,
                opacity: [0, 1],
                translateY: [20, 0],
                duration: 800,
                delay: anime.stagger(100, {start: 700}),
                easing: 'easeOutCubic'
            });
        }

        // Animate notification badge
        const notificationBadge = document.getElementById('notificationBadge');
        if (notificationBadge) {
            anime({
                targets: notificationBadge,
                scale: [1, 1.2, 1],
                duration: 1000,
                loop: true,
                easing: 'easeInOutSine'
            });
        }
    }

    startAISimulation() {
        // Simulate AI vulnerability detection updates
        setInterval(() => {
            if (Math.random() < 0.3) { // 30% chance every 10 seconds
                this.addNotification('AI Insight', this.aiResponses[Math.floor(Math.random() * this.aiResponses.length)], 'info');
            }
        }, 10000);

        // Simulate new activity
        setInterval(() => {
            if (Math.random() < 0.2) { // 20% chance every 15 seconds
                this.simulateNewActivity();
            }
        }, 15000);
    }

    simulateNewActivity() {
        const activities = [
            { user: 'Marketing Team', action: 'uploaded new ROPA', type: 'ROPA' },
            { user: 'IT Department', action: 'completed security audit', type: 'Security' },
            { user: 'HR Team', action: 'updated data retention policy', type: 'Policy' },
            { user: 'Finance Department', action: 'submitted compliance report', type: 'Report' }
        ];

        const activity = activities[Math.floor(Math.random() * activities.length)];
        this.addNotification('New Activity', `${activity.user} ${activity.action}`, 'activity');
    }

    switchRole(role) {
        this.currentRole = role;
        const profile = this.userProfiles[role];
        
        // Update user profile
        const userAvatar = document.getElementById('userAvatar');
        const userName = document.getElementById('userName');
        const userRole = document.getElementById('userRole');
        
        if (userAvatar) userAvatar.src = profile.avatar;
        if (userName) userName.textContent = profile.name;
        if (userRole) userRole.textContent = profile.role;

        // Update dashboard content
        this.updateDashboard();
        
        // Animate transition
        const dashboardContent = document.getElementById('dashboardContent');
        if (dashboardContent) {
            anime({
                targets: dashboardContent,
                opacity: [1, 0],
                duration: 200,
                easing: 'easeInCubic',
                complete: () => {
                    anime({
                        targets: dashboardContent,
                        opacity: [0, 1],
                        duration: 300,
                        easing: 'easeOutCubic'
                    });
                }
            });
        }
    }

    updateDashboard() {
        // Hide all dashboard sections
        document.querySelectorAll('.dashboard-section').forEach(section => {
            section.classList.add('hidden');
        });

        // Show relevant dashboard based on role
        const dashboardMap = {
            dpo: 'dpoDashboard',
            department: 'departmentDashboard',
            user: 'userDashboard'
        };

        const targetDashboard = document.getElementById(dashboardMap[this.currentRole]);
        if (targetDashboard) {
            targetDashboard.classList.remove('hidden');
        }
    }

    switchLanguage(lang) {
        this.currentLanguage = lang;
        const translations = this.translations[lang];
        
        if (!translations) return;

        // Update text content
        Object.keys(translations).forEach(key => {
            const element = document.getElementById(key);
            if (element) {
                element.textContent = translations[key];
            }
        });

        // Update hero title and subtitle
        const heroTitle = document.getElementById('heroTitle');
        const heroSubtitle = document.getElementById('heroSubtitle');
        
        if (heroTitle) heroTitle.textContent = translations.heroTitle;
        if (heroSubtitle) heroSubtitle.textContent = translations.heroSubtitle;

        // Animate text change
        if (heroTitle) {
            anime({
                targets: heroTitle,
                scale: [1, 1.05, 1],
                duration: 500,
                easing: 'easeInOutSine'
            });
        }
    }

    addNotification(title, message, type) {
        const notification = {
            id: Date.now(),
            title,
            message,
            type,
            timestamp: new Date()
        };

        this.notifications.unshift(notification);
        
        // Keep only last 10 notifications
        if (this.notifications.length > 10) {
            this.notifications = this.notifications.slice(0, 10);
        }

        // Update notification badge
        const badge = document.getElementById('notificationBadge');
        if (badge) {
            badge.textContent = Math.min(this.notifications.length, 9);
            if (this.notifications.length > 9) {
                badge.textContent = '9+';
            }
        }

        // Show toast notification for important ones
        if (type === 'critical' || type === 'info') {
            this.showToastNotification(title, message, type);
        }
    }

    showToastNotification(title, message, type) {
        const toast = document.createElement('div');
        const bgColor = {
            critical: 'bg-red-600',
            info: 'bg-blue-600',
            activity: 'bg-green-600'
        }[type] || 'bg-gray-600';

        toast.className = `fixed top-20 right-6 ${bgColor} text-white p-4 rounded-lg shadow-lg z-50 max-w-sm`;
        toast.innerHTML = `
            <div class="flex items-start space-x-3">
                <div class="flex-1">
                    <h4 class="font-medium text-sm">${title}</h4>
                    <p class="text-xs opacity-90 mt-1">${message}</p>
                </div>
                <button class="text-white hover:text-gray-200" onclick="this.parentElement.parentElement.remove()">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            </div>
        `;

        document.body.appendChild(toast);

        // Animate in
        anime({
            targets: toast,
            translateX: [300, 0],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutCubic'
        });

        // Auto remove after 5 seconds
        setTimeout(() => {
            anime({
                targets: toast,
                translateX: [0, 300],
                opacity: [1, 0],
                duration: 300,
                easing: 'easeInCubic',
                complete: () => {
                    if (toast.parentElement) {
                        toast.parentElement.removeChild(toast);
                    }
                }
            });
        }, 5000);
    }

    initChatbot() {
        // Pre-populate some chat messages
        setTimeout(() => {
            if (this.chatOpen) {
                this.addChatMessage('ai', "I've completed the analysis of your latest ROPA submission. Would you like to see the compliance report?");
            }
        }, 5000);
    }

    sendChatMessage() {
        const chatInput = document.getElementById('chatInput');
        const message = chatInput.value.trim();
        
        if (!message) return;

        // Add user message
        this.addChatMessage('user', message);
        chatInput.value = '';

        // Simulate AI response
        setTimeout(() => {
            const response = this.generateAIResponse(message);
            this.addChatMessage('ai', response);
        }, 1000 + Math.random() * 2000);
    }

    addChatMessage(sender, message) {
        const chatMessages = document.getElementById('chatMessages');
        if (!chatMessages) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = `flex items-start space-x-3 mb-4 ${sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`;
        
        const avatar = sender === 'ai' ? 'resources/ai-avatar.png' : this.userProfiles[this.currentRole].avatar;
        const bgColor = sender === 'ai' ? 'bg-gray-100' : 'bg-blue-100';
        const textAlign = sender === 'user' ? 'text-right' : 'text-left';

        messageDiv.innerHTML = `
            <img src="${avatar}" alt="${sender}" class="w-8 h-8 rounded-full">
            <div class="${bgColor} rounded-lg p-3 max-w-xs ${textAlign}">
                <p class="text-sm text-gray-800">${message}</p>
            </div>
        `;

        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        // Animate message appearance
        anime({
            targets: messageDiv,
            opacity: [0, 1],
            translateY: [20, 0],
            duration: 300,
            easing: 'easeOutCubic'
        });
    }

    generateAIResponse(userMessage) {
        const responses = [
            "I'll analyze that for you. Based on GDPR requirements, I recommend reviewing your data retention policies.",
            "That's a great question. Let me check our compliance database for the most recent guidance.",
            "I've identified some potential risks in your current setup. Would you like me to provide specific recommendations?",
            "According to Article 30 of GDPR, you'll need to document that processing activity in your ROPA.",
            "I can help you create a data protection impact assessment for that new project.",
            "Let me generate a compliance report that addresses your specific concerns."
        ];

        // Simple keyword-based responses
        if (userMessage.toLowerCase().includes('rospa') || userMessage.toLowerCase().includes('record')) {
            return "I can help you create and manage your Records of Processing Activities. Would you like me to review your current ROPA entries?";
        }
        
        if (userMessage.toLowerCase().includes('breach') || userMessage.toLowerCase().includes('incident')) {
            return "For data breach reporting, you'll need to notify the supervisory authority within 72 hours. I can help you prepare the notification.";
        }
        
        if (userMessage.toLowerCase().includes('compliance') || userMessage.toLowerCase().includes('gdpr')) {
            return "I can provide guidance on GDPR compliance requirements. What specific aspect would you like to know more about?";
        }

        return responses[Math.floor(Math.random() * responses.length)];
    }
}

// Initialize the platform when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const platform = new DataProtectionPlatform();
    
    // Add smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading animation for page transitions
    document.querySelectorAll('a[href$=".html"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href');
            
            // Create loading overlay
            const overlay = document.createElement('div');
            overlay.className = 'fixed inset-0 bg-white z-50 flex items-center justify-center';
            overlay.innerHTML = `
                <div class="text-center">
                    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p class="text-gray-600">Loading...</p>
                </div>
            `;
            
            document.body.appendChild(overlay);
            
            // Navigate after short delay
            setTimeout(() => {
                window.location.href = href;
            }, 500);
        });
    });

    // Initialize Splitting.js for text animations
    if (typeof Splitting !== 'undefined') {
        Splitting();
    }

    // Add intersection observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    document.querySelectorAll('.card-hover, .dashboard-section').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});