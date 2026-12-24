<p align="center">
  <a href="https://linux.dawidolko.pl/"><img src="docs/readme/banner.webp" alt="Deepin Desktop Portfolio: the login screen of the desktop in the browser" width="100%"></a>
</p>

# linux.dawidolko.pl

> 🐧 **Deepin Desktop Portfolio** - a desktop with a blog inside it: Deepin Linux rebuilt in Vue 2, with a terminal, a music player and markdown articles

![Vue.js](https://img.shields.io/badge/Vue.js-2-4FC08D?logo=vuedotjs&logoColor=white)
![Vuetify](https://img.shields.io/badge/Vuetify-UI-1867C0?logo=vuetify&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-2-06B6D4?logo=tailwindcss&logoColor=white)
![Markdown](https://img.shields.io/badge/markdown--it-articles-000000?logo=markdown&logoColor=white)
![License](https://img.shields.io/badge/License-AGPL--3.0-blue)

**Live site:** [linux.dawidolko.pl](https://linux.dawidolko.pl/)

**Based on [GoodManWEN.github.io](https://github.com/GoodManWEN/GoodManWEN.github.io) by [GoodManWEN](https://github.com/GoodManWEN), licensed under AGPL-3.0.** This repository is a modified version of that project and is released under the same licence. Most of the application code is his. See [what changed](#-changes-from-the-original). Not affiliated with Deepin; this is an interface imitation for portfolio purposes.

The description from here to "Thanks" follows the original author's own text, so "the author" and "I" mean GoodManWEN unless a paragraph says otherwise.

```
.
├── .github
│   └── workflows/static.yml   # publishes docs/ on GitHub Pages
├── blog                       # markdown articles
│   └── ...
├── docs                       # the generated static site
│   └── ...
├── misc
│   └── ...
├── public                     # icons, fonts, music, playlist
│   └── ...
├── src                        # desktop, windows, terminal, player, router, store
│   └── ...
├── .env
├── .env.production
├── .gitignore
├── babel.config.js
├── CNAME
├── CREDITS.md
├── generate.py                # builds the article index
├── LICENSE
├── package-lock.json
├── package.json
├── postcss.config.js
├── README.md
├── tailwind.config.js
├── update.cmd
└── vue.config.js
```

This is a web-driven blog tool that emulates the Deepin desktop UI, entirely reliant on Github Pages for open-source deployment. You can use it for a personal blog or as a personal resume.

This project was born by chance, as there was a need to organize a blog for project display recently. The author saw a similar version for Ubuntu on a forum, but since it was written in react, which I am not familiar with, I wanted to migrate a similar version to vue, hence this project.

When planning to start a project, the first challenge is deciding which system to emulate. Since the most popular Ubuntu has been done by others, reinventing the wheel seemed pointless. The author had also seen a MacOS version before, and Windows seemed too costly to mimic in detail due to many years of development. Despite the richness of Linux distributions, our choices seemed limited, with daily-use Red Hat-based distributions not focusing on desktop experience, making implementation less meaningful. The remaining widely accepted distributions were Manjaro, Fedora, and some so-called Gaming ready distros. I finally chose Deepin, which I haven't used but have heard a lot about, and the project is available on Github for vue developers worldwide, also serving as promotion for a domestic product.

## 🖼️ Screenshots

<p align="center">
  <img src="docs/readme/desktop.webp" alt="Deepin Desktop Portfolio on a desktop screen" width="74%">
  <img src="docs/readme/mobile.webp" alt="Deepin Desktop Portfolio on a phone" width="22%">
</p>

## Star History

[![Chart of the GitHub stars of this repository over time](https://api.star-history.com/svg?repos=dawidolko/Linux-Simulaing-System-GUI&type=Date)](https://star-history.com/#dawidolko/Linux-Simulaing-System-GUI&Date)

## Quick Start

This project is designed to be served by Github Pages, with all APIs being converted into static files for distribution. If you want to run and debug locally, try the following steps:

```
git clone https://github.com/dawidolko/Linux-Simulaing-System-GUI
cd Linux-Simulaing-System-GUI
npm install
npm run serve
```

If your npm and vue-cli versions are appropriate, this should be enough to get the program running at http://localhost:8080 (Node.js 14 or newer). You can find the used versions in the following section and `package.json` for reference.

If you wish to modify blog content, you should directly modify the content in the `/blog` directory, with all .md content being directly mapped to the website.

After modifications, execute the following commands to generate static files.

```
python3 generate.py
npm run build
```

Since vue-cli's default settings were modified, static files are generated in the /docs directory.

### How is this project different from similar desktop emulations?

The main focus is on a more complete window system implemented in this project. You can freely create multiple windows, move, resize them, and manage their display order just like in a normal operating system. It implements a simple recursive directory system, so you can map an entire folder as your blog. Additionally, a toy terminal is included.

### How can I update my blog?

If your blog is forked from this project and fully served by Github Pages, you only need to modify the content in the /blog directory and submit a commit. In this repository Actions only publish the `/docs` directory, so run the two commands above before the commit and commit the generated files as well.

If you directly forked this project, you need to check if your Actions are executed correctly. To my knowledge, some actions are automatically turned off upon forking until manually reactivated.

### How can I modify the music player?

This project implements a simple music player based on `vue-aplayer`. To modify the playlist, please change the `musics.json` file in the `public` directory, following the specified format. The playlist of this version holds public domain recordings of Chopin preludes, kept in `/public/music`. You can configure your distribution strategy and paste the music access links accordingly.

By default, if your music covers are self-distributed (not through a third party), the covers' directory is `/public/musiccovers`

### Further Explanation of Blog Functionality

To implement basic blog functionality, a typical requirement is to publish article links on third-party platforms, allowing users to directly locate your articles through the links. To achieve this effect, follow the routing rules below to construct links.

```
   https://{{domain}}/#/desktop/post/{{filename}}.md

   For example:
   https://linux.dawidolko.pl/#/desktop/post/README.md
```

On the logic level, the program recursively searches and returns the **first** item in the file tree that matches the required value. This means if you have multiple files with the same name but placed in different directories, the program can only return one and ignore the others. You do not need to worry about spaces in filenames, as they will be automatically escaped.

If no match is found, a 404 article will be displayed.

Articles are recognized by the program as follows: the program identifies the first line starting with `#` as the title, and the first line starting with a non-punctuation character as the summary.

### Acknowledgments

This project is based on the following open-source projects:

```
@vue/cli 4.5.11, Blank template with ESLint
vuetify default settings
sass & sass-loader
tailwindcss + postcss
animate.css
vuex
vue-router
axios & vue-axios
vue-wechat-title
```

Markdown rendering is based on:

```
markdown-it-vue
```

The music player is based on:

```
vue-aplayer
```

Inspired by the following projects:

- a version of Ubuntu written in React; the counterpart in this family is [Ubuntu-Simulaing-System-GUI](https://github.com/dawidolko/Ubuntu-Simulaing-System-GUI)
- [https://codepen.io/Krishna1947/pen/KKgZgLd](https://codepen.io/Krishna1947/pen/KKgZgLd)

### Contribution Methods

Any form of contribution to improve this system is welcome. However, since the author is a non-professional frontend programmer and is not familiar with how GUI should deploy automatic tests, this poses some difficulties for code merging in the open-source community. Without automatic tests, if you wish to submit a PR, you should indicate in the PR the reason for your changes, all the places modified, and the expected effects.

##### [Guidelines for further development](misc/Guidelines%20for%20further%20development.md)

### Existing Issues

As the author is from a big data background, this is a severe case of a non-professional frontend developer running off-topic. Due to limited time, the actual coding time was about three days, and many places were implemented with the principle of simplicity for small-scale data, inevitably bringing many problems.

Currently known UI differences from the native interface:

- I didn't have time to adjust fonts, and the interface uses a set of universal fonts, which have a significant difference from the original.
- Icons are all from screenshots to minimize acquisition difficulties.
- Most animations in this framework come from animate.css, showing some differences from native performance.

Similarly, although this module adheres to responsive design, it performs poorly on mobile platforms. Partly due to animate.css compatibility issues on mobile platforms and partly because many UI components were designed specifically for desktop platforms, I do not know how they should be laid out on mobile platforms.

## About Deepin

I have no affiliation with Deepin officials; this was purely written out of interest and to promote a domestic system, not for any form of profit from the project. If you are interested in Deepin, please visit the official website [https://www.deepin.org/](https://www.deepin.org/)

### Thanks

This project is open-source under the AGPLv3 license (see [License](#-license)). Thank you for browsing this project, and I hope you find joy in exploring it.

## 🛠️ Technology Stack

| Technology | Version | Role |
| --- | --- | --- |
| **Vue.js** | 2.6 | The desktop, the windows and the apps. |
| **Vuetify** | 2.4 | UI components. |
| **Tailwind CSS** | 2 | Styling of the Deepin shell. |
| **Vue Router + Vuex** | 3 | Routing and shared state. |
| **Axios** | 0.21 | Fetching article content. |
| **markdown-it-vue** | 1.1 | Rendering the blog posts. |
| **vue-aplayer** | 1.6 | The music player. |

## 🖥️ The Family

This is one of four desktop-simulator portfolios, each built on a different stack:

| Desktop | Stack | Live |
| ------- | ----- | ---- |
| Windows 10 | React + Fluent UI | [windows.dawidolko.pl](https://windows.dawidolko.pl) |
| Ubuntu 20.04 | Next.js + Tailwind CSS | [ubuntu.dawidolko.pl](https://ubuntu.dawidolko.pl) |
| macOS | React + TypeScript + Vite | [macos.dawidolko.pl](https://macos.dawidolko.pl) |
| Deepin Linux | Vue 2 + Vuetify | [linux.dawidolko.pl](https://linux.dawidolko.pl) |

## ♿ Accessibility

An accessibility panel in the corner of every page changes text size, contrast, font and motion, and remembers the choice on the device. It sits on top of the markup and does not replace accessible markup.

## ❤️ Support

Like the project? You can support it with [GitHub Sponsors](https://github.com/sponsors/dawidolko) or [Buy Coffee](https://buycoffee.to/dawidolko).

## 🔀 Changes from the original

Modified by [Dawid Olko](https://dawidolko.pl) from March 2024, last changed in November 2026. Compared with the original project:

- Refactored and reformatted the window, folder, text, sidebar and store code, and fixed window dragging.
- Added the accessibility panel, reduced motion support, labels and a page heading.
- Added canonical and social tags, robots.txt, a sitemap, llms.txt and a 404 page.
- Self-hosted the fonts and icons, converted images to WebP and painted the login screen before mounting.
- Replaced the commercial music playlist and its covers with public domain recordings, and added an empty playlist state.
- Replaced the original author's profile, skills and CodeWars pages in the About window with this project's own.
- Added a credits page, a source link and licence notices in the interface, and pointed the context menu and the editor window at this repository.

The blog posts and the terminal prompt are still the original author's.

The full history is in the commit log.

## 📄 License

[GNU Affero General Public License v3.0](LICENSE).

Copyright (C) 2021 [GoodManWEN](https://github.com/GoodManWEN). Modifications copyright (C) 2024-2026 [Dawid Olko](https://dawidolko.pl). The source of the deployed site is this repository. Fonts, images and music keep their own terms, listed in [CREDITS.md](CREDITS.md).

## 👨‍💻 Author

**Dawid Olko** · Fullstack / AI Developer

[Portfolio](https://olkodawid.dawidolko.pl) · [CV](https://cv.dawidolko.pl) · [LinkedIn](https://www.linkedin.com/in/dawidolko/) · [GitHub](https://github.com/dawidolko)
