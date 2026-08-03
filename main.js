"use strict";

/* ========================================
ハンバーガーメニュー
======================================== */

const header = document.querySelector(".header");
const hamburger = document.querySelector(".hamburger");
const drawerLinks = document.querySelectorAll(".drawer a");

hamburger.addEventListener("click", () => {
    const isOpen = header.classList.toggle("is-open");

    hamburger.setAttribute("aria-expanded", isOpen);
    document.body.classList.toggle("is-menu-open", isOpen);
});

drawerLinks.forEach((link) => {
    link.addEventListener("click", () => {
        header.classList.remove("is-open");
        hamburger.setAttribute("aria-expanded", "false");
        document.body.classList.remove("is-menu-open");
    });
});

/* ========================================
画面幅変更時にメニューを閉じる
======================================== */

window.addEventListener("resize", () => {
    if (window.innerWidth > 1100) {
        header?.classList.remove("is-open");
        hamburger?.setAttribute("aria-expanded", "false");
        hamburger?.setAttribute("aria-label", "メニューを開く");
        document.body.classList.remove("is-menu-open");
    }
});

/* ========================================
スムーススクロール
======================================== */

const anchorLinks = document.querySelectorAll('a[href^="#"]');

anchorLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");

        if (!href || href === "#") {
            return;
        }

        const target = document.querySelector(href);

        if (!target) {
            return;
        }

        event.preventDefault();

        const headerHeight = header?.offsetHeight ?? 0;
        const targetPosition =
            target.getBoundingClientRect().top +
            window.scrollY -
            headerHeight;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });
    });
});

/* ========================================
よくある質問
======================================== */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");

    if (!question) {
        return;
    }

    question.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");

        faqItems.forEach((otherItem) => {
            otherItem.classList.remove("is-open");

            const otherQuestion =
                otherItem.querySelector(".faq-question");

            otherQuestion?.setAttribute("aria-expanded", "false");
        });

        if (!isOpen) {
            item.classList.add("is-open");
            question.setAttribute("aria-expanded", "true");
        }
    });
});

/* ========================================
ページトップボタン
======================================== */

const pageTop = document.querySelector(".page-top");

const togglePageTop = () => {
    if (!pageTop) {
        return;
    }

    if (window.scrollY > 500) {
        pageTop.classList.add("is-visible");
    } else {
        pageTop.classList.remove("is-visible");
    }
};

window.addEventListener("scroll", togglePageTop);
togglePageTop();

pageTop?.addEventListener("click", (event) => {
    event.preventDefault();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* ========================================
お問い合わせフォーム
※デモ用の処理です
======================================== */

const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
    }

    if (formMessage) {
        formMessage.textContent =
            "お問い合わせありがとうございます。内容を確認後、ご連絡いたします。";
    }

    contactForm.reset();
});

$(function () {
    /* ========================================
    動きを減らす設定の確認
    ======================================== */
    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
        $(".js-hero-item, .hero-image").addClass("is-show");
        $(".js-fade-up, .js-slide-left, .js-slide-right").addClass("is-show");
        $(".js-stagger > *").addClass("is-show");
        return;
    }

    /* ========================================
    FV読み込みアニメーション
    ======================================== */
    $(".hero-image").addClass("is-show");

    $(".js-hero-item").each(function (index) {
        const $item = $(this);

        setTimeout(function () {
            $item.addClass("is-show");
        }, 500 + index * 400);
    });

    /* ========================================
    スクロールアニメーション
    ======================================== */
    function scrollAnimation() {
        const windowHeight = $(window).height();
        const scrollTop = $(window).scrollTop();
        const triggerPosition = scrollTop + windowHeight * 0.85;

        $(".js-fade-up, .js-slide-left, .js-slide-right").each(function () {
            const $element = $(this);
            const elementTop = $element.offset().top;

            if (triggerPosition > elementTop) {
                $element.addClass("is-show");
            }
        });

        $(".js-stagger").each(function () {
            const $container = $(this);
            const containerTop = $container.offset().top;

            if (
                triggerPosition > containerTop &&
                !$container.hasClass("is-animated")
            ) {
                $container.addClass("is-animated");

                $container.children().each(function (index) {
                    const $item = $(this);

                    setTimeout(function () {
                        $item.addClass("is-show");
                    }, index * 500);
                });
            }
        });
    }

    scrollAnimation();

    $(window).on("scroll resize", function () {
        scrollAnimation();
    });
});