document.addEventListener('DOMContentLoaded', () => {
    // Mobile Hamburger Menu Toggle
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const drawerLinks = document.querySelectorAll('.ifs-school-landing-drawer-link');

    function toggleMobileMenu() {
        if (!mobileDrawer || !mobileMenuToggle) return;
        mobileDrawer.classList.toggle('active');
        const icon = mobileMenuToggle.querySelector('i');
        if (mobileDrawer.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    }

    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    }

    drawerLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileDrawer && mobileDrawer.classList.contains('active')) {
                toggleMobileMenu();
            }
        });
    });

    // FAQ Accordion Interaction
    const faqItems = document.querySelectorAll('.ifs-school-landing-faq-item');
    faqItems.forEach(item => {
        item.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });
});