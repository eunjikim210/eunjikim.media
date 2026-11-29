/* Shows cv/Eunji_Kim_CV.pdf page by page. To update the CV, replace that one PDF file. */
import * as pdfjsLib from './pdfjs/pdf.min.mjs';
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL('./pdfjs/pdf.worker.min.mjs', import.meta.url).href;
const box = document.getElementById('cv-viewer');
try {
  const pdf = await pdfjsLib.getDocument(box.dataset.pdf).promise;
  const width = box.clientWidth || 800;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  for (let n = 1; n <= pdf.numPages; n++) {
    const page = await pdf.getPage(n);
    const base = page.getViewport({ scale: 1 });
    const viewport = page.getViewport({ scale: (width / base.width) * dpr });
    const canvas = document.createElement('canvas');
    canvas.width = Math.floor(viewport.width);
    canvas.height = Math.floor(viewport.height);
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', 'Curriculum vitae, page ' + n + ' of ' + pdf.numPages);
    box.appendChild(canvas);
    await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  }
} catch (err) {
  box.insertAdjacentHTML('beforeend', '<p class="note">The CV could not be shown here. Use the download button above.</p>');
}
