// document.addEventListener('DOMContentLoaded', () => {
    
//     // --- Responsive Mobile Navigation Toggle ---
//     const menuToggle = document.querySelector('.menu-toggle');
//     const navMenu = document.querySelector('.nav-menu');

//     menuToggle.addEventListener('click', () => {
//         navMenu.classList.toggle('active');
//         const icon = menuToggle.querySelector('i');
//         if (navMenu.classList.contains('active')) {
//             icon.className = 'fa-solid fa-xmark';
//         } else {
//             icon.className = 'fa-solid fa-bars';
//         }
//     });

//     // Close mobile menu when clicking a standard navigation link
//     document.querySelectorAll('.nav-link').forEach(link => {
//         link.addEventListener('click', () => {
//             navMenu.classList.remove('active');
//             menuToggle.querySelector('i').className = 'fa-solid fa-bars';
//         });
//     });


//     // --- Smooth Scroll Component Active State Tracker ---
//     const sections = document.querySelectorAll('section');
//     const navLinks = document.querySelectorAll('.nav-link');

//     const activeScrollOptions = {
//         threshold: 0.3,
//         rootMargin: "0px 0px -20% 0px"
//     };

//     const activeScrollObserver = new IntersectionObserver((entries) => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 let currentId = entry.target.getAttribute('id');
//                 navLinks.forEach(link => {
//                     link.classList.remove('active');
//                     if (link.getAttribute('href') === `#${currentId}`) {
//                         link.classList.add('active');
//                     }
//                 });
//             }
//         });
//     }, activeScrollOptions);

//     sections.forEach(section => activeScrollObserver.observe(section));


//     // --- Intersection Observer for Framer Motion Style Animations ---
//     const animationOptions = {
//         threshold: 0.15,
//         rootMargin: "0px 0px -50px 0px"
//     };

//     const scrollAnimationObserver = new IntersectionObserver((entries, observer) => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 entry.target.classList.add('visible');
//                 observer.unobserve(entry.target); // Runs once per load lifecycle
//             }
//         });
//     }, animationOptions);

//     document.querySelectorAll('.animate-scroll').forEach(element => {
//         scrollAnimationObserver.observe(element);
//     });
// });

// // --- Light / Dark Theme Toggle Logic ---
//     const themeToggle = document.querySelector('.theme-toggle');
//     const themeIcon = themeToggle.querySelector('i');

//     // Check for saved local preference, otherwise default to light mode
//     const currentTheme = localStorage.getItem('theme') || 'light';
    
//     if (currentTheme === 'dark') {
//         document.documentElement.setAttribute('data-theme', 'dark');
//         themeIcon.className = 'fa-solid fa-sun'; // Swap to sun icon in dark mode
//     }

//     themeToggle.addEventListener('click', () => {
//         let theme = 'light';
        
//         // Toggle the global data-theme attribute
//         if (document.documentElement.getAttribute('data-theme') !== 'dark') {
//             document.documentElement.setAttribute('data-theme', 'dark');
//             themeIcon.className = 'fa-solid fa-sun';
//             theme = 'dark';
//         } else {
//             document.documentElement.removeAttribute('data-theme');
//             themeIcon.className = 'fa-regular fa-moon';
//         }
        
//         // Save choice to local storage so it persists across page reloads
//         localStorage.setItem('theme', theme);
//     });
document.addEventListener('DOMContentLoaded', () => {
    
    // --- Responsive Mobile Navigation Toggle ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = menuToggle.querySelector('i');
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        });
    }

    // Close mobile menu when clicking a standard navigation link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu) navMenu.classList.remove('active');
            if (menuToggle) menuToggle.querySelector('i').className = 'fa-solid fa-bars';
        });
    });


    // --- Smooth Scroll Component Active State Tracker ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    const activeScrollOptions = {
        threshold: 0.3,
        rootMargin: "0px 0px -20% 0px"
    };

    const activeScrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                let currentId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, activeScrollOptions);

    sections.forEach(section => activeScrollObserver.observe(section));


    // --- Intersection Observer Scroll Animations ---
    const animationOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const scrollAnimationObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); 
            }
        });
    }, animationOptions);

    document.querySelectorAll('.animate-scroll').forEach(element => {
        scrollAnimationObserver.observe(element);
    });


    // --- Light / Dark Theme Toggle Logic ---
    const themeToggle = document.querySelector('.theme-toggle');
    const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

    // Check localStorage cache for rendering saved user choice
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (themeIcon) {
            themeIcon.className = 'fa-solid fa-sun';
        }
    } else {
        document.documentElement.removeAttribute('data-theme');
        if (themeIcon) {
            themeIcon.className = 'fa-regular fa-moon';
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            let theme = 'light';
            
            if (document.documentElement.getAttribute('data-theme') !== 'dark') {
                document.documentElement.setAttribute('data-theme', 'dark');
                if (themeIcon) themeIcon.className = 'fa-solid fa-sun';
                theme = 'dark';
            } else {
                document.documentElement.removeAttribute('data-theme');
                if (themeIcon) themeIcon.className = 'fa-regular fa-moon';
            }
            
            localStorage.setItem('theme', theme);
        });
    }
});