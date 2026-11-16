# Sidebar Navigation Menu

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/sidebar-navigation-menu/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable responsive recreation of the uploaded 15.13-second screen recording.

## Screen content reproduced

- Page title: **Sidebar Navigation Menu**
- White / light-grey dashboard canvas on a black page.
- Orange outline around the demo and code preview.
- Top-left dark hamburger button with three `.bar` spans.
- Dashboard heading: **Dashboard Canvas**
- Description: “Click the hamburger icon in the top-left corner to witness the sidebar panel experience. The navigation utilizes modern CSS transitions mapped to hardware-accelerated transforms, producing fluid interaction layout mechanics.”
- Dark navy slide-in sidebar with five links:
  - Dashboard
  - Analytics
  - Projects
  - Messages
  - Settings
- Dark translucent overlay and blurred dashboard while the menu is open.
- Hamburger transforms into an X close icon.
- HTML snippet panel below the demo, matching the source structure shown in the video.

## HTML source visible in the video

The following markup is legible in the recording and has been preserved:

```html
<button class="menu-toggle" aria-label="Toggle Navigation Menu">
  <span class="bar"></span>
  <span class="bar"></span>
  <span class="bar"></span>
</button>

<nav class="sidebar">
  <ul class="nav-menu">
    <li class="nav-item active"><a href="#" class="nav-link">Dashboard</a></li>
    <li class="nav-item"><a href="#" class="nav-link">Analytics</a></li>
    <li class="nav-item"><a href="#" class="nav-link">Projects</a></li>
    <li class="nav-item"><a href="#" class="nav-link">Messages</a></li>
    <li class="nav-item"><a href="#" class="nav-link">Settings</a></li>
  </ul>
</nav>

<div class="overlay"></div>
```

The video does not display the full CSS or JavaScript source. The CSS transitions, sidebar transform, overlay behavior, blur, active link state, and accessibility behavior have been reconstructed to make the menu work as a complete standalone project.

## How to run

1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. Click the hamburger icon to open the sidebar.
4. Click the overlay, hamburger / X, or press Escape to close it.
5. Select a menu item to update the dashboard heading and active state.

No npm installation, framework, build step, or internet connection is required.

## Files

- `index.html` — dashboard canvas, navigation menu, and visible HTML snippet
- `style.css` — page styling, slide-in sidebar, overlay, blur, and transitions
- `script.js` — open/close behavior, active navigation, and keyboard support
- `README.md` — source transcription and setup guide

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
