<div align="center">
 
# 🔖 BookMark Manager
 
**A clean, lightweight bookmark manager that runs entirely in your browser.**
 
No accounts. No build step. No frameworks.
 
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
 
</div>
 
---
 
## ✨ Features
 
- ➕ **Add, edit and delete** bookmarks, with a confirmation before deleting
- 🔍 **Instant search** across titles and URLs
- 💾 **Saved locally** using `localStorage`, so bookmarks survive page reloads
- 🌗 **Light and dark themes** that follow your system setting
- 📱 **Responsive layout** for desktop and mobile
- ⌨️ **Visible focus outlines** for keyboard navigation
- 🛡️ **Link validation** that accepts only `http://` and `https://` addresses
 
## 🚀 Getting Started
 
You need a modern web browser and a local web server. The example below uses Python 3.
 
```bash
git clone https://github.com/Priyanshu2272204/BookMark-Manager.git
cd BookMark-Manager
python3 -m http.server 8000
```
 
Then open **http://localhost:8000/Source%20Code/** in your browser.
 
> **Note:** Start the server from the repository root. The page loads its CSS and JavaScript from root-relative paths, so double-clicking `index.html` will not work.
 
## 🧭 Usage
 
| Action | How |
| --- | --- |
| Add a bookmark | Click **Add bookmark**, enter a title and link, then **Save bookmark** |
| Open a bookmark | Click it (opens in a new tab) |
| Edit a bookmark | Click **Edit**, change the details, then **Save changes** |
| Delete a bookmark | Click **Delete** and confirm |
| Search | Type in the search box |
 
## 📁 Project Structure
 
```text
BookMark-Manager/
├── Source Code/
│   ├── CSS/
│   │   └── style.css    # Layout, themes and responsive styles
│   ├── index.html       # Page markup
│   └── script.js        # Bookmark logic and storage
└── README.md
```
 
## 🔒 Your Data
 
Bookmarks are stored only in your browser and are never sent to a server by this app. Clearing your site data removes them, and they do not sync between browsers or devices. The Figtree font is loaded from Google Fonts.
 
## 🗺️ Roadmap
 
- [ ] Import and export bookmarks
- [ ] Folders or tags
- [ ] Sorting options
- [ ] Website favicons
 
## 🤝 Contributing
 
Contributions are welcome.
 
1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push the branch: `git push origin feature/your-feature`
5. Open a pull request
 
## 👤 Author
 
**Priyanshu** · [@Priyanshu2272204](https://github.com/Priyanshu2272204)
 
---
 
<div align="center">
 
If you find this project useful, consider giving it a ⭐
 
</div>
 
