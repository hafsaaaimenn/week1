// Task 5: Interactive Flexbox & Grid Playground Engine
function updateThemeUI(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const themeIcon = document.getElementById('themeIcon');
  const themeText = document.getElementById('themeText');
  if (themeIcon) themeIcon.innerHTML = theme === 'light' ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>' : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  if (themeText) themeText.textContent = theme === 'light' ? 'Light' : 'Dark';
}

window.addEventListener('message', (e) => {
  if (e.data && e.data.theme) updateThemeUI(e.data.theme);
});

document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('site_theme') || document.documentElement.getAttribute('data-theme') || 'dark';
  updateThemeUI(savedTheme);

  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      updateThemeUI(next);
      localStorage.setItem('site_theme', next);
    });
  }
  const displayMode = document.getElementById('displayMode');
  const flexDirection = document.getElementById('flexDirection');
  const justifyContent = document.getElementById('justifyContent');
  const alignItems = document.getElementById('alignItems');
  const gapSize = document.getElementById('gapSize');

  const flexGroup = document.getElementById('flexControls');
  const gridGroup = document.getElementById('gridControls');
  const gridColumns = document.getElementById('gridColumns');

  const livePreviewBox = document.getElementById('livePreviewBox');
  const codeSnippet = document.getElementById('codeSnippet');

  function updatePlayground() {
    const mode = displayMode.value;
    const gap = gapSize.value;

    if (mode === 'flex') {
      flexGroup.style.display = 'flex';
      gridGroup.style.display = 'none';

      const dir = flexDirection.value;
      const justify = justifyContent.value;
      const align = alignItems.value;

      livePreviewBox.style.display = 'flex';
      livePreviewBox.style.flexDirection = dir;
      livePreviewBox.style.justifyContent = justify;
      livePreviewBox.style.alignItems = align;
      livePreviewBox.style.gap = gap;
      livePreviewBox.style.gridTemplateColumns = 'none';

      codeSnippet.textContent = `.container {
  display: flex;
  flex-direction: ${dir};
  justify-content: ${justify};
  align-items: ${align};
  gap: ${gap};
}`;
    } else {
      flexGroup.style.display = 'none';
      gridGroup.style.display = 'flex';

      const cols = gridColumns.value;

      livePreviewBox.style.display = 'grid';
      livePreviewBox.style.gridTemplateColumns = cols;
      livePreviewBox.style.gap = gap;

      codeSnippet.textContent = `.container {
  display: grid;
  grid-template-columns: ${cols};
  gap: ${gap};
}`;
    }
  }

  displayMode.addEventListener('change', updatePlayground);
  flexDirection.addEventListener('change', updatePlayground);
  justifyContent.addEventListener('change', updatePlayground);
  alignItems.addEventListener('change', updatePlayground);
  gapSize.addEventListener('change', updatePlayground);
  gridColumns.addEventListener('change', updatePlayground);

  // Initial update
  updatePlayground();
});
