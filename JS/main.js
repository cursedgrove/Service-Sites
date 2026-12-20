// ===== Page switching =====
function showPage(pageId, tabTitle) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    document.title = tabTitle;

    // remember which tab is open
    localStorage.setItem('currentPage', JSON.stringify({ pageId, tabTitle }));
}

const saved = JSON.parse(localStorage.getItem('currentPage'));
if (saved && document.getElementById(saved.pageId)) {
    showPage(saved.pageId, saved.tabTitle);
}