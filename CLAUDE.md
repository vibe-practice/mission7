# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Y-VISION 광고대행사(대표: 윤진수) 프로필 웹사이트. INNOCEAN 스타일의 화이트 & 블랙 기반 원페이지 사이트.

## Tech Stack

Pure static site — vanilla HTML/CSS/JS only. No build tools, no frameworks, no package manager.

- `index.html` — 전체 HTML 구조 (원페이지, 6개 섹션 + 네비게이션 + 푸터)
- `style.css` — 스타일, 레이아웃, CSS 애니메이션 (CSS 변수 기반 테마)
- `script.js` — 인터랙션, 스크롤 애니메이션, 모바일 메뉴

## Development

No build step. Open `index.html` directly in a browser. No tests or linting configured.

## Architecture

**Scroll Animation System:** Elements with `.reveal` class + direction modifier (`.fade-up`, `.fade-left`, `.fade-right`, `.fade-in`) are observed by `IntersectionObserver` (threshold 0.15). On viewport entry, `.active` class is added to trigger CSS transitions. Each element is unobserved after activation (one-shot).

**Hero Animation Sequence:** On DOMContentLoaded: (1) hero title slides up at 300ms, (2) slogan text is split into per-character `<span class="char">` elements at 800ms with 40ms stagger delay.

**Navigation State:** Scroll listener toggles `.scrolled` class on `<header>` at 60px threshold, switching from transparent to white background with backdrop blur.

**Mobile Menu:** Hamburger button toggles `.active` (on button) and `.open` (on overlay). Body overflow is locked when menu is open. Menu links close overlay before smooth-scrolling.

**Marquee:** CSS `@keyframes marquee` with `translateX(-50%)` on duplicated content. Pauses on hover via `animation-play-state`.

## Design Tokens (CSS Variables)

Colors: `--black: #0a0a0a`, `--white: #ffffff`, `--gray-light: #f5f5f5`, `--gray-mid: #888888`
Fonts: `--font-kr` (Pretendard via Google Fonts), `--font-display` (Arial Black / Helvetica Neue)
Responsive sizing uses `clamp()` throughout — hero title is `clamp(80px, 15vw, 220px)`.

## Conventions

- BEM-like naming: `.block__element` (e.g., `.hero__title`, `.services__card-inner`)
- Korean content with English section headers
- Mobile breakpoint at 768px, tablet at 1024px
- All animations use `--transition: 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)`
