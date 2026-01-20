// DOXX Website - Ultimate 18 Steps with Mobile Optimization
// Version: 7.0 - Complete with Space Background & Dynamic Starfield

(function () {
  "use strict";

  // Initialize everything when DOM is ready
  document.addEventListener("DOMContentLoaded", function () {
    // Add loaded class to body
    document.body.classList.add("js-loaded");

    // Initialize all features
    initPerfectCentering();
    initMobileMenu();
    initLanguageSelector();
    initStatsCounter();
    initCallButton();
    initBackToTop();
    initSmoothScroll();
    initNotifications();
    initFormValidation();
    initAnalytics();
    initResponsiveAdjustments();
    initMobileCallButtonPositioning();
    initStaircaseRailings();
    initDynamicStarfield();
    initPerformanceOptimizations();

    console.log(
      "🚀 DOXX Website - Complete with 18 Steps, Railings & Space Background - Ready!",
    );
  });

  // 1. Perfect Centering for All Elements
  function initPerfectCentering() {
    try {
      // Perfectly center call button icon
      const callButton = document.querySelector(
        ".enhanced-vibrating-call-button",
      );
      if (callButton) {
        const icon = callButton.querySelector("i");
        if (icon) {
          icon.style.cssText = `
            position: absolute !important;
            top: 50% !important;
            left: 50% !important;
            transform: translate(-50%, -50%) !important;
            margin: 0 !important;
            z-index: 3;
          `;
        }

        callButton.addEventListener(
          "touchstart",
          function () {
            this.style.transform = "scale(0.95)";
          },
          { passive: true },
        );

        callButton.addEventListener(
          "touchend",
          function () {
            this.style.transform = "";
          },
          { passive: true },
        );
      }

      // Center hero buttons
      document.querySelectorAll(".hero-buttons .btn").forEach((btn) => {
        btn.style.cssText += `
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          text-align: center !important;
        `;

        const icon = btn.querySelector("i");
        if (icon) icon.style.marginRight = "8px";
      });

      // Center feature icons
      document.querySelectorAll(".feature-icon").forEach((icon) => {
        icon.style.cssText += `
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          margin-left: auto !important;
          margin-right: auto !important;
        `;
      });

      // Center mega favicon
      const megaFavicon = document.querySelector(".hero-mega-favicon");
      if (megaFavicon) {
        megaFavicon.style.cssText += `
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          flex-direction: column !important;
        `;
      }
    } catch (error) {
      console.warn("Perfect centering error:", error);
    }
  }

  // 2. Mobile Menu Functionality
  function initMobileMenu() {
    try {
      const menuToggle = document.querySelector(".js-menu-toggle");
      const mobileOverlay = document.querySelector(".mobile-menu-overlay");
      const closeBtn = document.querySelector(".close-menu");
      const body = document.body;

      if (!menuToggle || !mobileOverlay) return;

      function openMenu() {
        mobileOverlay.classList.add("active");
        body.style.overflow = "hidden";
        menuToggle.classList.add("active");
        document
          .querySelector(".siteHeader__toggle")
          .setAttribute("aria-expanded", "true");

        const mobilePhone = document.querySelector(".mobile-phone");
        if (mobilePhone) {
          mobilePhone.style.cssText += `
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
          `;
        }
      }

      function closeMenu() {
        mobileOverlay.classList.remove("active");
        body.style.overflow = "";
        menuToggle.classList.remove("active");
        document
          .querySelector(".siteHeader__toggle")
          .setAttribute("aria-expanded", "false");
      }

      menuToggle.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        mobileOverlay.classList.contains("active") ? closeMenu() : openMenu();
      });

      if (closeBtn) closeBtn.addEventListener("click", closeMenu);

      document.querySelectorAll(".mobile-menu-nav a").forEach((link) => {
        link.addEventListener("click", closeMenu);
      });

      mobileOverlay.addEventListener("click", function (e) {
        if (e.target === mobileOverlay) closeMenu();
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && mobileOverlay.classList.contains("active")) {
          closeMenu();
        }
      });

      window.addEventListener("resize", function () {
        if (
          window.innerWidth >= 992 &&
          mobileOverlay.classList.contains("active")
        ) {
          closeMenu();
        }
      });
    } catch (error) {
      console.warn("Mobile menu error:", error);
    }
  }

  // 3. Language Selector
  function initLanguageSelector() {
    try {
      const languageSelectors = document.querySelectorAll(".header-lang");

      languageSelectors.forEach((selector) => {
        const currentLang = selector.querySelector(".current-language");
        const dropdown = selector.querySelector(".header-lang-dropdown");

        if (!currentLang || !dropdown) return;

        selector.addEventListener("mouseenter", function () {
          if (window.innerWidth > 768) dropdown.classList.add("active");
        });

        selector.addEventListener("mouseleave", function () {
          if (window.innerWidth > 768) dropdown.classList.remove("active");
        });

        currentLang.addEventListener("click", function (e) {
          e.stopPropagation();
          if (window.innerWidth <= 768) dropdown.classList.toggle("active");
        });

        currentLang.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            dropdown.classList.toggle("active");
          }
        });
      });

      document.addEventListener("click", function (e) {
        if (!e.target.closest(".header-lang")) {
          document
            .querySelectorAll(".header-lang-dropdown")
            .forEach((dropdown) => {
              dropdown.classList.remove("active");
            });
        }
      });

      document.querySelectorAll(".header-lang-dropdown a").forEach((link) => {
        link.addEventListener("click", function (e) {
          e.preventDefault();
          const lang = this.getAttribute("data-lang");

          document.querySelectorAll(".current-language").forEach((el) => {
            el.textContent = this.textContent;
          });

          document
            .querySelectorAll(".header-lang-dropdown")
            .forEach((dropdown) => {
              dropdown.classList.remove("active");
            });

          showNotification(
            `Language changed to ${this.textContent}`,
            "success",
          );
          localStorage.setItem("doxx-language", lang);

          if (typeof gtag === "function") {
            gtag("event", "language_change", {
              event_category: "engagement",
              event_label: lang,
            });
          }

          console.log("Language switched to:", lang);
        });

        link.addEventListener("keydown", function (e) {
          if (e.key === "Enter") this.click();
        });
      });

      const savedLang = localStorage.getItem("doxx-language");
      if (savedLang) {
        const langLink = document.querySelector(
          `.header-lang-dropdown a[data-lang="${savedLang}"]`,
        );
        if (langLink) {
          document.querySelectorAll(".current-language").forEach((el) => {
            el.textContent = langLink.textContent;
          });
        }
      }
    } catch (error) {
      console.warn("Language selector error:", error);
    }
  }

  // 4. Animated Stats Counter
  function initStatsCounter() {
    try {
      const statNumbers = document.querySelectorAll(".stat-number[data-count]");
      if (!statNumbers.length) return;

      let hasAnimated = false;

      function animateCounter(element, start, end, duration = 2000) {
        const startTime = performance.now();
        const hasPlus = element.textContent.includes("+");
        const hasPercent = element.textContent.includes("%");

        function update(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);
          const easeOut = 1 - Math.pow(1 - progress, 3);
          const currentValue = Math.floor(easeOut * (end - start) + start);

          element.textContent =
            currentValue + (hasPlus ? "+" : "") + (hasPercent ? "%" : "");

          if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
      }

      if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting && !hasAnimated) {
                statNumbers.forEach((el) => {
                  const targetValue = parseInt(el.getAttribute("data-count"));
                  animateCounter(el, 0, targetValue);
                });
                hasAnimated = true;
                observer.disconnect();
              }
            });
          },
          {
            threshold: 0.3,
            rootMargin: "50px",
          },
        );

        const statsSection = document.querySelector(".hero-stats");
        if (statsSection) observer.observe(statsSection);
      } else {
        function checkStats() {
          const statsSection = document.querySelector(".hero-stats");
          if (!statsSection || hasAnimated) return;

          const rect = statsSection.getBoundingClientRect();
          const isInViewport =
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <=
              (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <=
              (window.innerWidth || document.documentElement.clientWidth);

          if (isInViewport && !hasAnimated) {
            statNumbers.forEach((el) => {
              const targetValue = parseInt(el.getAttribute("data-count"));
              animateCounter(el, 0, targetValue);
            });
            hasAnimated = true;
            window.removeEventListener("scroll", checkStats);
          }
        }

        window.addEventListener("scroll", checkStats);
        setTimeout(checkStats, 500);
      }
    } catch (error) {
      console.warn("Stats counter error:", error);
    }
  }

  // 5. Enhanced Call Button
  function initCallButton() {
    try {
      const callButtons = document.querySelectorAll(
        ".enhanced-vibrating-call-button, .mobile-phone, .mobile-call-button",
      );

      callButtons.forEach((button) => {
        button.style.cssText += `
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
        `;

        button.addEventListener(
          "touchstart",
          function () {
            this.style.transform = "scale(0.95)";
            this.style.transition = "transform 0.1s ease";
          },
          { passive: true },
        );

        button.addEventListener(
          "touchend",
          function () {
            setTimeout(() => {
              this.style.transform = "";
              this.style.transition = "transform 0.3s ease";
            }, 150);
          },
          { passive: true },
        );

        button.addEventListener("mousedown", function () {
          this.style.transform = "scale(0.95)";
        });

        button.addEventListener("mouseup", function () {
          setTimeout(() => (this.style.transform = ""), 150);
        });

        button.addEventListener("mouseleave", function () {
          this.style.transform = "";
        });

        button.addEventListener("click", function () {
          if (typeof gtag === "function") {
            gtag("event", "phone_call", {
              event_category: "conversion",
              event_label: "call_button_click",
            });
          }
        });
      });
    } catch (error) {
      console.warn("Call button error:", error);
    }
  }

  // 6. Back to Top Button
  function initBackToTop() {
    try {
      const backToTopBtn = document.createElement("button");
      backToTopBtn.className = "back-to-top";
      backToTopBtn.setAttribute("aria-label", "Back to top");
      backToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
      backToTopBtn.style.cssText = `
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
      `;
      document.body.appendChild(backToTopBtn);

      let scrollTimeout;
      function handleScroll() {
        const scrollY =
          window.pageYOffset || document.documentElement.scrollTop;

        if (scrollY > 500) {
          backToTopBtn.classList.add("visible");
        } else {
          backToTopBtn.classList.remove("visible");
        }

        const header = document.querySelector(".siteHeader");
        if (scrollY > 100) {
          header.classList.add("scrolled");
        } else {
          header.classList.remove("scrolled");
        }
      }

      window.addEventListener("scroll", function () {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(handleScroll, 10);
      });

      handleScroll();

      backToTopBtn.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });

        if (typeof gtag === "function") {
          gtag("event", "back_to_top", { event_category: "engagement" });
        }
      });
    } catch (error) {
      console.warn("Back to top error:", error);
    }
  }

  // 7. Smooth Scroll
  function initSmoothScroll() {
    try {
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          const href = this.getAttribute("href");
          if (href === "#" || href === "#!") return;

          const target = document.querySelector(href);
          if (!target) return;

          e.preventDefault();

          const headerHeight =
            document.querySelector(".siteHeader").offsetHeight;
          const targetPosition =
            target.getBoundingClientRect().top +
            window.pageYOffset -
            headerHeight;

          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });

          if (history.pushState) history.pushState(null, null, href);

          target.setAttribute("tabindex", "-1");
          target.focus();
          setTimeout(() => target.removeAttribute("tabindex"), 1000);
        });
      });
    } catch (error) {
      console.warn("Smooth scroll error:", error);
    }
  }

  // 8. Notification System
  function initNotifications() {
    try {
      window.showNotification = function (message, type = "info") {
        const notification = document.createElement("div");
        notification.className = `notification notification-${type}`;
        notification.setAttribute("role", "alert");
        notification.setAttribute("aria-live", "polite");

        const messageSpan = document.createElement("span");
        messageSpan.textContent = message;
        messageSpan.style.flex = "1";

        const closeBtn = document.createElement("button");
        closeBtn.className = "notification-close";
        closeBtn.setAttribute("aria-label", "Close notification");
        closeBtn.innerHTML = "&times;";
        closeBtn.style.cssText = `
          display: flex;
          align-items: center;
          justify-content: center;
        `;

        notification.appendChild(messageSpan);
        notification.appendChild(closeBtn);
        document.body.appendChild(notification);

        setTimeout(() => notification.classList.add("show"), 10);

        const autoRemove = setTimeout(() => {
          notification.classList.remove("show");
          setTimeout(() => notification.remove(), 400);
        }, 5000);

        closeBtn.addEventListener("click", function () {
          clearTimeout(autoRemove);
          notification.classList.remove("show");
          setTimeout(() => notification.remove(), 400);
        });

        notification.addEventListener("keydown", function (e) {
          if (e.key === "Escape") closeBtn.click();
        });

        return notification;
      };
    } catch (error) {
      console.warn("Notifications error:", error);
    }
  }

  // 9. Form Validation
  function initFormValidation() {
    try {
      const forms = document.querySelectorAll("form");
      if (!forms.length) return;

      forms.forEach((form) => {
        form.setAttribute("novalidate", "novalidate");

        form.addEventListener("submit", function (e) {
          e.preventDefault();
          let isValid = true;

          const requiredFields = form.querySelectorAll("[required]");
          requiredFields.forEach((field) => {
            if (!field.value.trim()) {
              isValid = false;
              field.classList.add("error");
              showNotification(
                `Please fill in ${field.name || "required field"}`,
                "error",
              );
            } else {
              field.classList.remove("error");
            }
          });

          const emailField = form.querySelector('input[type="email"]');
          if (emailField && emailField.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailField.value)) {
              isValid = false;
              emailField.classList.add("error");
              showNotification("Please enter a valid email address", "error");
            }
          }

          if (isValid) {
            showNotification("Form submitted successfully!", "success");
            console.log("Form data:", new FormData(form));

            if (typeof gtag === "function") {
              gtag("event", "form_submit", {
                event_category: "conversion",
                event_label: form.id || "contact_form",
              });
            }

            setTimeout(() => form.reset(), 1500);
          }
        });

        form.querySelectorAll("input, textarea").forEach((field) => {
          field.addEventListener("blur", function () {
            if (this.hasAttribute("required") && !this.value.trim()) {
              this.classList.add("error");
            } else {
              this.classList.remove("error");
            }
          });
        });
      });
    } catch (error) {
      console.warn("Form validation error:", error);
    }
  }

  // 10. Analytics Events
  function initAnalytics() {
    try {
      const trackElements = document.querySelectorAll(
        'a[href^="tel:"], a[href^="mailto:"], .btn, .feature-link, .siteFooter__social a',
      );

      trackElements.forEach((element) => {
        element.addEventListener("click", function () {
          const action =
            this.textContent.trim() || this.getAttribute("href") || "click";
          const category = this.className.includes("btn") ? "button" : "link";

          if (typeof gtag === "function") {
            gtag("event", "click", {
              event_category: category,
              event_label: action,
              value: 1,
            });
          }

          console.log(`Analytics: ${category} - ${action}`);
        });
      });

      let scrollDepth = 0;
      window.addEventListener(
        "scroll",
        function () {
          const scrollPosition = window.pageYOffset;
          const pageHeight =
            document.documentElement.scrollHeight - window.innerHeight;
          const scrollPercent = (scrollPosition / pageHeight) * 100;

          [25, 50, 75, 100].forEach((threshold) => {
            if (scrollPercent >= threshold && scrollDepth < threshold) {
              scrollDepth = threshold;
              if (typeof gtag === "function") {
                gtag("event", "scroll", {
                  event_category: "engagement",
                  event_label: `scrolled_${threshold}%`,
                  value: threshold,
                });
              }
            }
          });
        },
        { passive: true },
      );

      let pageLoadTime = Date.now();
      window.addEventListener("beforeunload", function () {
        const timeSpent = Math.round((Date.now() - pageLoadTime) / 1000);
        if (typeof gtag === "function" && timeSpent > 5) {
          gtag("event", "time_spent", {
            event_category: "engagement",
            event_label: "page_time",
            value: timeSpent,
          });
        }
      });
    } catch (error) {
      console.warn("Analytics error:", error);
    }
  }

  // 11. Responsive Adjustments
  function initResponsiveAdjustments() {
    try {
      function adjustForScreenSize() {
        const isMobile = window.innerWidth < 768;
        const isTablet = window.innerWidth >= 768 && window.innerWidth <= 991;
        const staircase = document.querySelector(
          ".staircase-animation-ultimate",
        );

        if (!staircase) return;

        if (isMobile) {
          staircase.style.cssText = `
            position: absolute !important;
            left: 0 !important;
            top: 50% !important;
            transform: translateY(-50%) !important;
            width: 60px !important;
            height: 80% !important;
            margin: 0 !important;
            z-index: 5 !important;
            display: block !important;
          `;

          const heroContent = document.querySelector(".hero-content");
          if (heroContent) heroContent.style.paddingLeft = "80px";
        } else if (isTablet) {
          staircase.style.cssText = `
            position: absolute !important;
            left: 2% !important;
            top: -60px !important;
            transform: none !important;
            width: 100px !important;
            height: calc(100% + 100px) !important;
            z-index: 4 !important;
          `;
        } else {
          staircase.style.cssText = `
            position: absolute !important;
            left: 5% !important;
            top: -80px !important;
            transform: none !important;
            width: 180px !important;
            height: calc(100% + 120px) !important;
            z-index: 4 !important;
          `;
        }

        if (
          isMobile ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          document
            .querySelectorAll(
              ".hero-favicon, .tech-circle, .ascending-favicon-ultimate, .railing-posts",
            )
            .forEach((el) => {
              el.style.animationDuration = "2s";
            });
        }

        const faviconGrid = document.querySelector(".favicon-grid");
        if (faviconGrid) {
          if (isMobile) {
            faviconGrid.style.gridTemplateColumns = "repeat(3, 1fr)";
            faviconGrid.style.gridTemplateRows = "repeat(5, 1fr)";
            faviconGrid.style.opacity = "0.02";
          } else if (isTablet) {
            faviconGrid.style.gridTemplateColumns = "repeat(4, 1fr)";
            faviconGrid.style.gridTemplateRows = "repeat(4, 1fr)";
            faviconGrid.style.opacity = "0.025";
          } else {
            faviconGrid.style.gridTemplateColumns = "repeat(5, 1fr)";
            faviconGrid.style.gridTemplateRows = "repeat(3, 1fr)";
            faviconGrid.style.opacity = "0.03";
          }
        }

        if (isMobile) {
          document.querySelectorAll(".feature-card").forEach((card) => {
            card.style.margin = "0 auto 30px";
            card.style.maxWidth = "350px";
          });
        }
      }

      adjustForScreenSize();

      let resizeTimer;
      window.addEventListener(
        "resize",
        function () {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(adjustForScreenSize, 150);
        },
        { passive: true },
      );

      window.addEventListener("load", function () {
        setTimeout(adjustForScreenSize, 300);

        document.querySelectorAll("img").forEach((img) => {
          if (img.complete) {
            img.classList.add("loaded");
          } else {
            img.addEventListener("load", function () {
              this.classList.add("loaded");
            });
          }
        });

        setTimeout(() => {
          if (typeof showNotification === "function") {
            showNotification(
              "Welcome to DOXX - 18 Years of IT Excellence",
              "success",
            );
          }
        }, 1000);
      });

      window.addEventListener("orientationchange", function () {
        setTimeout(adjustForScreenSize, 300);
      });
    } catch (error) {
      console.warn("Responsive adjustments error:", error);
    }
  }

  // 12. Mobile Call Button Positioning
  function initMobileCallButtonPositioning() {
    try {
      function positionCallButtonForMobile() {
        const isMobile = window.innerWidth < 768;
        const callButtonContainer = document.querySelector(
          ".mobile-call-button-container",
        );
        const staircase = document.querySelector(
          ".staircase-animation-ultimate",
        );

        if (!isMobile || !callButtonContainer || !staircase) {
          if (callButtonContainer) {
            callButtonContainer.style.cssText = "";
            callButtonContainer.classList.remove("mobile-call-button-fix");
          }
          return;
        }

        const staircaseRect = staircase.getBoundingClientRect();
        const header = document.querySelector(".siteHeader");
        const headerHeight = header ? header.offsetHeight : 70;

        const leftPosition = Math.max(10, staircaseRect.right + 10);

        callButtonContainer.style.cssText = `
          position: absolute !important;
          left: ${leftPosition}px !important;
          top: ${headerHeight + window.innerHeight / 2}px !important;
          transform: translateY(-50%) !important;
          z-index: 1001 !important;
        `;

        callButtonContainer.classList.add("mobile-call-button-fix");
      }

      positionCallButtonForMobile();

      let resizeTimer;
      window.addEventListener(
        "resize",
        function () {
          clearTimeout(resizeTimer);
          resizeTimer = setTimeout(positionCallButtonForMobile, 250);
        },
        { passive: true },
      );

      setTimeout(positionCallButtonForMobile, 1000);
      window.addEventListener("orientationchange", function () {
        setTimeout(positionCallButtonForMobile, 500);
      });
    } catch (error) {
      console.warn("Mobile call button positioning error:", error);
    }
  }

  // 13. Staircase Railings Animation
  function initStaircaseRailings() {
    try {
      const staircase = document.querySelector(".staircase-ultimate");
      if (!staircase) return;

      const railings = document.querySelectorAll(".staircase-rails");
      railings.forEach((railing, index) => {
        setInterval(
          () => {
            const currentOpacity = parseFloat(railing.style.opacity) || 1;
            railing.style.opacity = Math.random() * 0.3 + 0.7;
          },
          2000 + index * 500,
        );
      });

      const posts = document.querySelectorAll(".railing-posts");
      posts.forEach((post, index) => {
        post.style.animationDelay = `${index * 0.2}s`;

        if (window.innerWidth > 768) {
          post.addEventListener("mouseenter", () => {
            post.style.transform = "scale(1.5)";
          });

          post.addEventListener("mouseleave", () => {
            post.style.transform = "scale(1.2)";
          });
        }

        post.addEventListener("click", () => {
          post.style.transform = "scale(1.8)";
          setTimeout(() => (post.style.transform = "scale(1.2)"), 300);
        });
      });

      if (window.innerWidth < 768) {
        staircase.addEventListener(
          "touchstart",
          () => {
            staircase.style.filter = "brightness(1.2)";
            setTimeout(() => (staircase.style.filter = "brightness(1)"), 300);
          },
          { passive: true },
        );
      }
    } catch (error) {
      console.warn("Staircase railings error:", error);
    }
  }

  // 14. Dynamic Starfield Generation
  function initDynamicStarfield() {
    try {
      const heroBackground = document.querySelector(".hero-background");
      if (!heroBackground) return;

      // Create dynamic stars
      const starCount = window.innerWidth < 768 ? 50 : 150;
      const starsContainer = document.createElement("div");
      starsContainer.className = "dynamic-stars";
      starsContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
      `;

      for (let i = 0; i < starCount; i++) {
        const star = document.createElement("div");
        const size = Math.random() * 2 + 0.5;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 10 + 5;
        const delay = Math.random() * 5;
        const opacity = Math.random() * 0.7 + 0.3;

        star.style.cssText = `
          position: absolute;
          width: ${size}px;
          height: ${size}px;
          left: ${x}%;
          top: ${y}%;
          background: white;
          border-radius: 50%;
          box-shadow: 0 0 ${size * 2}px white;
          animation: starTwinkle ${duration}s ease-in-out ${delay}s infinite alternate;
          opacity: ${opacity};
        `;

        starsContainer.appendChild(star);
      }

      // Add CSS for animation
      const style = document.createElement("style");
      style.textContent = `
        @keyframes starTwinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.2); }
        }
      `;
      document.head.appendChild(style);

      heroBackground.appendChild(starsContainer);

      // Create moving nebulae only on desktop
      if (window.innerWidth > 768) {
        const nebulaCount = 3;
        for (let i = 0; i < nebulaCount; i++) {
          const nebula = document.createElement("div");
          const width = Math.random() * 300 + 200;
          const height = Math.random() * 300 + 200;
          const x = Math.random() * 100;
          const y = Math.random() * 100;
          const color =
            i === 0
              ? "rgba(138, 43, 226, 0.1)"
              : i === 1
                ? "rgba(0, 102, 204, 0.1)"
                : "rgba(0, 150, 255, 0.1)";
          const duration = Math.random() * 40 + 20;

          nebula.style.cssText = `
            position: absolute;
            width: ${width}px;
            height: ${height}px;
            left: ${x}%;
            top: ${y}%;
            background: radial-gradient(circle at center, ${color} 0%, transparent 70%);
            border-radius: 50%;
            filter: blur(40px);
            animation: nebulaFloat ${duration}s ease-in-out infinite alternate;
            z-index: 1;
          `;

          heroBackground.appendChild(nebula);
        }

        const nebulaStyle = document.createElement("style");
        nebulaStyle.textContent = `
          @keyframes nebulaFloat {
            0% { transform: translate(0, 0) scale(1); opacity: 0.3; }
            33% { transform: translate(50px, -30px) scale(1.1); opacity: 0.5; }
            66% { transform: translate(-30px, 50px) scale(0.9); opacity: 0.4; }
            100% { transform: translate(-50px, -20px) scale(1.2); opacity: 0.3; }
          }
        `;
        document.head.appendChild(nebulaStyle);
      }

      console.log("🌟 Dynamic starfield generated");
    } catch (error) {
      console.warn("Starfield generation error:", error);
    }
  }

  // 15. Performance Optimizations
  function initPerformanceOptimizations() {
    try {
      // Lazy load images
      if ("IntersectionObserver" in window) {
        const lazyImages = document.querySelectorAll("img[data-src]");
        if (lazyImages.length > 0) {
          const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute("data-src");
                imageObserver.unobserve(img);
              }
            });
          });

          lazyImages.forEach((img) => imageObserver.observe(img));
        }
      }

      // Optimize for reduced motion preference
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        document.querySelectorAll("*").forEach((el) => {
          el.style.animationPlayState = "paused";
        });

        const staircase = document.querySelector(
          ".staircase-animation-ultimate",
        );
        if (staircase) {
          staircase.style.display = "block";
          staircase.style.animation = "none";
        }
      }

      // Prevent accidental zoom on mobile
      document.addEventListener(
        "touchstart",
        function (e) {
          if (e.touches.length > 1) e.preventDefault();
        },
        { passive: false },
      );

      // Check CSS loading
      function checkCSSLoaded() {
        if (document.styleSheets.length > 0) {
          document.body.classList.add("css-loaded");
        }
      }

      checkCSSLoaded();
      setTimeout(checkCSSLoaded, 100);

      // Service Worker Registration
      if (
        "serviceWorker" in navigator &&
        window.location.protocol === "https:"
      ) {
        window.addEventListener("load", function () {
          navigator.serviceWorker
            .register("/sw.js")
            .then(function (registration) {
              console.log(
                "ServiceWorker registration successful:",
                registration.scope,
              );
            })
            .catch(function (err) {
              console.log("ServiceWorker registration failed:", err);
            });
        });
      }
    } catch (error) {
      console.warn("Performance optimizations error:", error);
    }
  }

  // 16. Error handling
  window.addEventListener("error", function (e) {
    console.error("Unhandled error:", e.error);
  });

  // Expose functions for debugging
  window.doxx = {
    showNotification: window.showNotification,
    refreshLayout: function () {
      initResponsiveAdjustments();
      initMobileCallButtonPositioning();
      console.log("Layout refreshed");
    },
  };
})();
