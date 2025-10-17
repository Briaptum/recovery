// Language Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
    const langToggle = document.getElementById('langToggle');
    const body = document.body;
    let currentLang = 'en';

    // Language data
    const translations = {
        en: {
            'langToggle': 'ភាសាខ្មែរ',
            'Get Your Facebook Account Back Safely': 'យកគណនី Facebook របស់អ្នកវិញដោយសុវត្ថិភាព',
            'Free step-by-step guide to recover your disabled Facebook account. Avoid scams and take the right action.': 'មគ្គុទេសក៍ដោះស្រាយជំហានទៅមុខដោយឥតគិតថ្លៃដើម្បីស្តារគណនី Facebook ដែលត្រូវបានបិទ។ ជៀសវាងការបោកបញ្ឆោត និងធ្វើសកម្មភាពដែលត្រឹមត្រូវ។',
            'Accounts Recovered': 'គណនីដែលបានស្តារ',
            'Free Service': 'សេវាកម្មឥតគិតថ្លៃ',
            'Available': 'អាចប្រើបាន',
            'Quick Start Guide': 'មគ្គុទេសក៍ចាប់ផ្តើមរហ័ស',
            'Read the Guide': 'អានមគ្គុទេសក៍',
            'Follow our step-by-step instructions': 'ធ្វើតាមការណែនាំជំហានទៅមុខរបស់យើង',
            'Download Your Data': 'ទាញយកទិន្នន័យរបស់អ្នក',
            'Save your photos and information': 'រក្សាទុករូបភាព និងព័ត៌មានរបស់អ្នក',
            'Submit Appeal': 'ដាក់ពាក្យបណ្តឹង',
            'Use our template message': 'ប្រើសារគំរូរបស់យើង',
            'Wait & Stay Safe': 'រង់ចាំ និងសុវត្ថិភាព',
            'Avoid paying fake recovery services': 'ជៀសវាងការបង់ប្រាក់សេវាកម្មស្តារក្លែង'
        },
        kh: {
            'langToggle': 'English',
            'យកគណនី Facebook របស់អ្នកវិញដោយសុវត្ថិភាព': 'Get Your Facebook Account Back Safely',
            'មគ្គុទេសក៍ដោះស្រាយជំហានទៅមុខដោយឥតគិតថ្លៃដើម្បីស្តារគណនី Facebook ដែលត្រូវបានបិទ។ ជៀសវាងការបោកបញ្ឆោត និងធ្វើសកម្មភាពដែលត្រឹមត្រូវ។': 'Free step-by-step guide to recover your disabled Facebook account. Avoid scams and take the right action.',
            'គណនីដែលបានស្តារ': 'Accounts Recovered',
            'សេវាកម្មឥតគិតថ្លៃ': 'Free Service',
            'អាចប្រើបាន': 'Available',
            'មគ្គុទេសក៍ចាប់ផ្តើមរហ័ស': 'Quick Start Guide',
            'អានមគ្គុទេសក៍': 'Read the Guide',
            'ធ្វើតាមការណែនាំជំហានទៅមុខរបស់យើង': 'Follow our step-by-step instructions',
            'ទាញយកទិន្នន័យរបស់អ្នក': 'Download Your Data',
            'រក្សាទុករូបភាព និងព័ត៌មានរបស់អ្នក': 'Save your photos and information',
            'ដាក់ពាក្យបណ្តឹង': 'Submit Appeal',
            'ប្រើសារគំរូរបស់យើង': 'Use our template message',
            'រង់ចាំ និងសុវត្ថិភាព': 'Wait & Stay Safe',
            'ជៀសវាងការបង់ប្រាក់សេវាកម្មស្តារក្លែង': 'Avoid paying fake recovery services'
        }
    };

    // Toggle language
    langToggle.addEventListener('click', function() {
        currentLang = currentLang === 'en' ? 'kh' : 'en';
        body.setAttribute('data-lang', currentLang);
        
        // Update all elements with data attributes
        const elements = document.querySelectorAll('[data-en], [data-kh]');
        elements.forEach(element => {
            const enText = element.getAttribute('data-en');
            const khText = element.getAttribute('data-kh');
            
            if (currentLang === 'kh') {
                element.textContent = khText || element.textContent;
            } else {
                element.textContent = enText || element.textContent;
            }
        });
        
        // Update button text
        langToggle.textContent = currentLang === 'en' ? 'ភាសាខ្មែរ' : 'English';
    });

    // Copy Template Functionality
    const copyBtn = document.getElementById('copyTemplate');
    const templateText = document.getElementById('appealTemplate');

    copyBtn.addEventListener('click', function() {
        templateText.select();
        templateText.setSelectionRange(0, 99999); // For mobile devices
        
        try {
            document.execCommand('copy');
            
            // Show success feedback
            const originalText = copyBtn.textContent;
            copyBtn.textContent = currentLang === 'en' ? 'Copied!' : 'បានចម្លង!';
            copyBtn.style.background = '#10b981';
            
            setTimeout(() => {
                copyBtn.textContent = originalText;
                copyBtn.style.background = '#10b981';
            }, 2000);
        } catch (err) {
            // Fallback for modern browsers
            navigator.clipboard.writeText(templateText.value).then(() => {
                const originalText = copyBtn.textContent;
                copyBtn.textContent = currentLang === 'en' ? 'Copied!' : 'បានចម្លង!';
                copyBtn.style.background = '#10b981';
                
                setTimeout(() => {
                    copyBtn.textContent = originalText;
                    copyBtn.style.background = '#10b981';
                }, 2000);
            }).catch(() => {
                alert(currentLang === 'en' ? 'Failed to copy. Please select and copy manually.' : 'មិនអាចចម្លងបាន។ សូមជ្រើសរើស និងចម្លងដោយដៃ។');
            });
        }
    });


    // Feedback Form
    const feedbackForm = document.getElementById('feedbackForm');
    
    feedbackForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(feedbackForm);
        const feedbackData = {
            helpful: formData.get('helpful'),
            comments: formData.get('feedbackText'),
            timestamp: new Date().toISOString()
        };
        
        // Store feedback
        const feedbacks = JSON.parse(localStorage.getItem('userFeedback') || '[]');
        feedbacks.push(feedbackData);
        localStorage.setItem('userFeedback', JSON.stringify(feedbacks));
        
        // Show success message
        showMessage(
            currentLang === 'en' ? 'Thank you for your feedback!' : 'សូមអរគុណសម្រាប់មតិយោបល់របស់អ្នក!',
            'success'
        );
        
        // Reset form
        feedbackForm.reset();
    });


    // Message Display Function
    function showMessage(message, type = 'info') {
        // Remove existing messages
        const existingMessages = document.querySelectorAll('.message');
        existingMessages.forEach(msg => msg.remove());
        
        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `message ${type}`;
        messageEl.textContent = message;
        
        // Style based on type
        switch (type) {
            case 'success':
                messageEl.style.background = '#d1fae5';
                messageEl.style.border = '2px solid #10b981';
                messageEl.style.color = '#065f46';
                break;
            case 'error':
                messageEl.style.background = '#fef2f2';
                messageEl.style.border = '2px solid #f87171';
                messageEl.style.color = '#dc2626';
                break;
            default:
                messageEl.style.background = '#dbeafe';
                messageEl.style.border = '2px solid #60a5fa';
                messageEl.style.color = '#1e40af';
        }
        
        // Add common styles
        messageEl.style.padding = '1rem';
        messageEl.style.borderRadius = '8px';
        messageEl.style.margin = '1rem 0';
        messageEl.style.fontWeight = '500';
        messageEl.style.position = 'fixed';
        messageEl.style.top = '20px';
        messageEl.style.right = '20px';
        messageEl.style.zIndex = '10000';
        messageEl.style.maxWidth = '400px';
        messageEl.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        
        // Add to page
        document.body.appendChild(messageEl);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            messageEl.remove();
        }, 5000);
    }


    // Smooth scrolling for anchor links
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

    // Initialize everything
    
    // Add some demo data for testing
    if (!localStorage.getItem('userFeedback')) {
        localStorage.setItem('userFeedback', JSON.stringify([]));
    }
});

// Utility function to format dates
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Export data function (for admin purposes)
function exportData() {
    const feedback = JSON.parse(localStorage.getItem('userFeedback') || '[]');
    
    const data = {
        feedback: feedback,
        exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `facebook-recovery-data-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}
