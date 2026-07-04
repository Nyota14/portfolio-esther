async function loadComponent(targetId, filePath) {
  const target = document.getElementById(targetId);

  if (!target) return;

  try {
    const response = await fetch(filePath);

    if (!response.ok) {
      throw new Error(`Impossible de charger ${filePath}`);
    }

    target.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
    target.innerHTML = `
      <div style="padding:1rem;border:1px solid #ef4444;color:#991b1b;background:#fee2e2">
        Erreur : impossible de charger ${filePath}.
      </div>
    `;
  }
}

document.addEventListener('DOMContentLoaded', async () => {
  await Promise.all([
    loadComponent('site-header', 'components/header.html'),
    loadComponent('site-footer', 'components/footer.html')
  ]);

  document.dispatchEvent(new Event('site:components-loaded'));
});