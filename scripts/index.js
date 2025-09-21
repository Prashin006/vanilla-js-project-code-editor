// =================== UTILITIES ========================
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s)); // returns a `NodeList` which we convert into an Array
const out = $('#output'); // ouput div which displays the logs
const preview = $('#preview'); // iframe element that displays the preview
const STORAGE_KEY = 'academy-codelab-web';

// the below function makes our HTML safer and less prone to XSS attacks
const escapeHTML = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
      }[c])
  );

function log(msg, type = 'info') {
  /* this functions logs to the output div */
  const color =
    type === 'error'
      ? 'var(--err)'
      : type === 'warn'
      ? 'var(--warn)'
      : 'var(--brand)';

  const time = new Date().toLocaleTimeString();
  const line = document.createElement('div');
  line.innerHTML = `<span style="color: ${color}">[${time}]</span> ${escapeHTML(
    msg
  )}`;
  out.appendChild(line);
  // below line of code expands the div element in height as and when new lines are appended to the div.out element and not providing scrollbars but just expanding the element
  out.scrollTop = out.scrollHeight;
}

function clearOut() {
  out.innerHTML = '';
}

// `?.` is the optional chaining operator in js. It checks if the argument before the `?` is not undefined or null, and if it is valid it proceeds to call on the methods
$('#clearOut')?.addEventListener('click', clearOut);

function makeEditor(id, mode) {
  /* configures and returns the editor */
  const ed = ace.edit(id, {
    theme: 'ace/theme/dracula',
    mode,
    tabSize: 2,
    useSoftTabs: true,
    showPrintMargin: false,
    wrap: true,
  });
  ed.session.setUseWrapMode(true);
  // when the user clicks the `bindKey` shortcut, the function inside of exec() gets executed (in our case the `runWeb` & `saveProject` functions)
  ed.commands.addCommand({
    name: 'run',
    bindKey: {
      win: 'Ctrl-Enter',
      mac: 'Command-Enter',
    },
    exec() {
      runWeb(false);
    },
  });
  ed.commands.addCommand({
    name: 'save',
    bindKey: {
      wind: 'Ctrl-S',
      mac: 'Command-S',
    },
    exec() {
      saveProject();
    },
  });
  return ed;
}

const ed_html = makeEditor('ed_html', 'ace/mode/html');
const ed_css = makeEditor('ed_css', 'ace/mode/css');
const ed_js = makeEditor('ed_js', 'ace/mode/javascript');

const TAB_ORDER = ['html', 'css', 'js'];

const wraps = Object.fromEntries(
  $$('#webEditors .editor-wrap').map((item) => [item.dataset.pane, item])
);

const editors = {
  html: ed_html,
  css: ed_css,
  js: ed_js,
};

function activePane() {
  const activeTab = $('#webTabs .tab.active');
  return activeTab ? activeTab.dataset.pane : 'html';
}

function showPane(name) {
  TAB_ORDER.forEach((item) => {
    if (wraps[item]) {
      wraps[item].hidden = item !== name;
    }
  });

  $$('#webTabs .tab').forEach((item) => {
    const on = item.dataset.pane === name;
    item.classList.toggle('active', on);
    item.setAttribute('aria-selected', on);
    item.tabIndex = on ? 0 : -1;
  });

  // requestAnimationFrame(() => {
  //   const ed = editors[name];
  //   if (ed && ed.resize) {
  //     ed.resize(true);
  //     ed.focus();
  //   }
  // });
}

$('#webTabs')?.addEventListener('click', (event) => {
  // `event.target.closest(selector);` Starting from the element that was directly clicked (or triggered the event), find the nearest ancestor (or itself) that matches this specific CSS selector.
  const btn = event.target.closest('.tab');
  if (!btn) return;
  showPane(btn.dataset.pane);
});

$('#webTabs')?.addEventListener('keydown', (event) => {
  const idx = TAB_ORDER.indexOf(activePane());
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    const delta = event.key === 'ArrowLeft' ? -1 : 1;
    showPane(TAB_ORDER[(idx + delta + TAB_ORDER.length) % TAB_ORDER.length]);
  }
});

showPane('html');

function buildWebSRCDoc(withTests = false) {
  const html = ed_html.getValue();
  const css = ed_css.getValue();
  const js = ed_js.getValue();
  const tests = ($('#testArea')?.value || '').trim();

  return `
  <!DOCTYPE html>
  <html lang="en" dir="ltr">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="description" content="This code editor is developed by Prashin Tech & Innovation" />
      <style>
        ${css}
      </style>
    </head>

    <body>
      ${html}
      <script>
        try{
          ${js}
          ${withTests && tests ? `\n/* TESTS */\n${tests}` : ''}
        } catch(err){
          console.error(err, err.message); 
        }
      </script>
    </body>
  </html>
  `;
}

function runWeb(withTests = false) {
  preview.srcdoc = buildWebSRCDoc(withTests);
  log(withTests ? 'Run with Tests.' : 'Web Preview updated.');
}

$('#runWeb')?.addEventListener('click', () => runWeb(false));
$('#runTests')?.addEventListener('click', () => runWeb(true));
$('#openPreview')?.addEventListener('click', () => {
  const src = buildWebSRCDoc();
  const win = window.open('prashin: tech & innovation');
  win.document.open();
  win.document.writeln(src);
  win.document.close(); // close the window to prevent losing resources
});

function projectJSON() {
  return {
    version: 1,
    kind: 'web-only',
    assignment: $('#assignment')?.value || '',
    test: $('#testArea')?.value || '',
    html: ed_html.getValue(),
    css: ed_css.getValue(),
    js: ed_js.getValue(),
  };
}

function loadProject(obj) {
  try {
    if ($('#assignment')) $('#assignment').value = obj.assignment || '';
    if ($('#testArea')) $('#testArea').value = obj.test || '';
    // the "-1" in second argument in setValue method means that the cursor will be at the start of the line
    ed_html.setValue(obj.html || '', -1);
    ed_css.setValue(obj.css || '', -1);
    ed_js.setValue(obj.js || '', -1);
    log('Web Project Loaded');
  } catch (err) {
    log(`Unable to Load the Project: ${err}`, 'error');
  }
}

function setDefaultContent() {
  ed_html.setValue(`<!-- Write your HTML code here -->`, -1);
  ed_css.setValue(`/* Write your CSS code here */`, -1);
  ed_js.setValue(`// Write your JavaScript code here`, -1);
}

function saveProject() {
  try {
    const data = JSON.stringify(projectJSON(), null, 2);
    // `localStorage` is a system in the browser that stores temporary data inside the user's browser itself. This data will be removed once the user removes the cache. It is one of the most easy ways to store data in the web
    localStorage.setItem(STORAGE_KEY, data);
    const blob = new Blob([data], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'prashin-tech-n-innovation.json';
    a.click(); // programmatic way of clicking on an anchor element
    log('Saved locally & downloaded JSON file');
  } catch (err) {
    log(`Unable to save project: ${err}`, 'error');
  }
}

function save() {
  try {
    const data = JSON.stringify(projectJSON(), null, 2);
    localStorage.setItem(STORAGE_KEY, data);
    log(`Project Changes Saved timely`);
  } catch (err) {
    log(`Unable to save project timely. Try again`, 'error');
  }
}

$('#saveBtn')?.addEventListener('click', saveProject);
$('#loadBtn')?.addEventListener('click', () => $('#openFile').click());
$('#openFile')?.addEventListener('change', async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    const obj = JSON.parse(await file.text());
    loadProject(obj);
  } catch (err) {
    log('Invalid Project File', 'error');
  }
});

try {
  const cache = localStorage.getItem(STORAGE_KEY);
  if (cache) {
    loadProject(JSON.parse(cache));
  } else {
    setDefaultContent();
  }
} catch (err) {
  setDefaultContent();
}

// We save the project every minute
const intervalId = setInterval(save, 120000);

// Set the current year inside of the span inside the footer
let span = document.getElementById('current-year');
let year = new Date();
span.innerHTML = year.getFullYear();

log('Ready - Web Only Editor (HTML / CSS / JavaScript)');
