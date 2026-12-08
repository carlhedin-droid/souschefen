/* Recept att dela och skriva ut.
   Delning: receptet packas (deflate + base64url) i länkens #-del, så inget sparas på någon server
   och mottagaren behöver varken konto eller nyckel. Samma utskriftsvy används i appen och på delningssidan. */
(function () {
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\n+/g, '<br>');

  const b64url = bytes => { let s = ''; for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  const unb64url = str => { const s = atob(str.replace(/-/g, '+').replace(/_/g, '/')); const b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); return b; };
  async function pipe(bytes, stream) { return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer()); }

  // Bara det som behövs för att läsa och laga – inte chatt, röst, dryck eller byten
  function slim(r) {
    const s = x => (typeof x === 'string' && x.trim()) ? x.trim() : undefined;
    const out = {
      title: s(r.title), origin: s(r.origin), countries: Array.isArray(r.countries) && r.countries.length ? r.countries : undefined,
      intro: s(r.intro), tag: s(r.tag), time: s(r.time), activeTime: s(r.activeTime), ahead: s(r.ahead), source: s(r.source),
      servings: r.servings || 4, overview: r.overview?.length ? r.overview : undefined,
      ingredients: (r.ingredients || []).map(i => ({ id: i.id, amount: s(i.amount), name: i.name, note: s(i.note), group: s(i.group) })),
      steps: (r.steps || []).map(x => ({ title: s(x.title), text: x.text, uses: x.uses?.length ? x.uses : undefined, minutes: x.minutes || undefined, optional: x.optional || undefined })),
      notes: r.notes?.length ? r.notes.map(n => ({ title: n.title, text: n.text, kind: n.kind, ings: n.ings?.length ? n.ings : undefined, steps: n.steps?.length ? n.steps : undefined })) : undefined,
      troubleshoot: r.troubleshoot?.length ? r.troubleshoot : undefined, serveWith: r.serveWith?.length ? r.serveWith : undefined,
      storage: r.storage || undefined, health: r.health?.rating ? { rating: r.health.rating, why: s(r.health.why) } : undefined,
    };
    return JSON.parse(JSON.stringify(out));
  }
  async function encode(r) {
    const bytes = new TextEncoder().encode(JSON.stringify(slim(r)));
    if (!('CompressionStream' in window)) return 'u' + b64url(bytes);
    return 'z' + b64url(await pipe(bytes, new CompressionStream('deflate')));
  }
  async function decode(str) {
    const kind = str[0], data = unb64url(decodeURIComponent(str.slice(1)));
    const bytes = kind === 'z' ? await pipe(data, new DecompressionStream('deflate')) : data;
    const r = JSON.parse(new TextDecoder().decode(bytes));
    if (!r || !Array.isArray(r.ingredients) || !Array.isArray(r.steps)) throw new Error('bad recipe');
    return r;
  }

  const T = {
    sv: { ing: 'Ingredienser', steps: 'Gör så här', portions: 'portioner', ahead: 'Börja i förväg', notes: 'Kockens noter', trouble: 'Om det går fel', serve: 'Servera med',
      store: 'Förvaring och rester', fridge: 'Kyl', freezer: 'Frys', leftovers: 'Rester', optional: 'kan hoppas över', active: 'Aktiv tid', total: 'totalt', weekday: 'Vardag', weekend: 'Helg',
      source: 'Källa', from: 'Recept från Souschefen', health: { bra: 'Bra för hälsomålet', neutral: 'Neutral för hälsomålet', 'mindre bra': 'Mindre bra för hälsomålet' },
      kinds: { val: 'Val', teknik: 'Teknik', byte: 'Byte', inkop: 'Inköp', forvag: 'I förväg', lattare: 'Lättare', genvag: 'Genväg' }, step: 'steg' },
    en: { ing: 'Ingredients', steps: 'Method', portions: 'servings', ahead: 'Start ahead', notes: "Chef's notes", trouble: 'If it goes wrong', serve: 'Serve with',
      store: 'Storage and leftovers', fridge: 'Fridge', freezer: 'Freezer', leftovers: 'Leftovers', optional: 'optional', active: 'Active', total: 'total', weekday: 'Weekday', weekend: 'Weekend',
      source: 'Source', from: 'Recipe from Souschefen', health: { bra: 'Good for the health goal', neutral: 'Neutral for the health goal', 'mindre bra': 'Less good for the health goal' },
      kinds: { val: 'Choice', teknik: 'Technique', byte: 'Swap', inkop: 'Shopping', forvag: 'Make ahead', lattare: 'Lighter', genvag: 'Shortcut' }, step: 'step' },
  };

  // Hela receptet på en sida: ingredienser och steg sida vid sida, noterna som fotnoter vid stegen
  function html(r, opts = {}) {
    const t = T[opts.lang === 'en' ? 'en' : 'sv'];
    const groups = [];
    r.ingredients.forEach(i => { let g = groups.find(x => x.name === (i.group || '')); if (!g) groups.push(g = { name: i.group || '', items: [] }); g.items.push(i); });
    const notes = (r.notes || []).map((n, k) => ({ ...n, no: k + 1 }));
    // Samma placering som i appen: notens steg, annars första steget som använder ingrediensen
    const placeOf = n => n.steps?.length ? n.steps : n.kind === 'val' || !n.ings?.length ? [] : [r.steps.findIndex(st => (st.uses || []).some(u => n.ings.includes(u))) + 1];
    const stepNotes = k => notes.filter(n => placeOf(n).includes(k + 1));
    const ingNotes = id => notes.filter(n => n.kind === 'val' && (n.ings || []).includes(id));
    const sup = list => list.length ? ` <sup>${list.map(n => n.no).join(',')}</sup>` : '';
    const isHelg = String(r.tag || '').toLowerCase() === 'helg';
    const times = [r.activeTime && `${t.active} ${r.activeTime}`, r.time && (r.activeTime ? `${t.total} ${r.time}` : r.time)].filter(Boolean).join(', ');
    const meta = [`${opts.portions || r.servings || 4} ${t.portions}`, times, r.tag && (isHelg ? t.weekend : t.weekday), r.health?.rating && t.health[r.health.rating]].filter(Boolean);
    let host = ''; try { host = r.source ? new URL(r.source).hostname.replace(/^www\./, '') : ''; } catch { }
    const st = r.storage;
    return `<article class="pr">
  <header class="pr-head">
    ${r.origin ? `<p class="pr-origin">${esc(r.origin)}</p>` : ''}
    <h1>${esc(r.title)}</h1>
    <p class="pr-meta">${meta.map(esc).join(' · ')}${host ? ` · ${t.source}: <a href="${esc(r.source)}">${esc(host)}</a>` : ''}</p>
    ${r.intro ? `<p class="pr-intro">${esc(r.intro)}</p>` : ''}
    ${r.ahead ? `<p class="pr-ahead"><strong>${t.ahead}:</strong> ${esc(r.ahead)}</p>` : ''}
  </header>
  <div class="pr-body">
    <section class="pr-ing"><h2>${t.ing}</h2>
      ${groups.map(g => `${g.name ? `<h3>${esc(g.name)}</h3>` : ''}<ul>${g.items.map(i => `<li><span class="pr-amt">${esc(i.amount || '')}</span><span>${esc(i.name)}${i.note ? ` <em>${esc(i.note)}</em>` : ''}${sup(ingNotes(i.id))}</span></li>`).join('')}</ul>`).join('')}
    </section>
    <section class="pr-steps"><h2>${t.steps}</h2>
      <ol>${r.steps.map((s, k) => `<li>${s.title ? `<strong class="pr-st">${esc(s.title)}${s.optional ? ` <em>(${t.optional})</em>` : ''}</strong> ` : s.optional ? `<em>(${t.optional})</em> ` : ''}${esc(s.text)}${sup(stepNotes(k))}</li>`).join('')}</ol>
    </section>
  </div>
  ${notes.length ? `<section class="pr-notes"><h2>${t.notes}</h2><ol>${notes.map(n => `<li><strong>${esc(t.kinds[n.kind] || t.kinds.teknik)} – ${esc(n.title)}.</strong> ${md(n.text)}</li>`).join('')}</ol></section>` : ''}
  ${r.troubleshoot?.length || r.serveWith?.length || st ? `<div class="pr-extra">
    ${r.serveWith?.length ? `<section><h2>${t.serve}</h2><ul>${r.serveWith.map(x => `<li><strong>${esc(x.name)}</strong>${x.why ? ` – ${esc(x.why)}` : ''}</li>`).join('')}</ul></section>` : ''}
    ${st ? `<section><h2>${t.store}</h2><ul>${st.fridge ? `<li><strong>${t.fridge}:</strong> ${esc(st.fridge)}</li>` : ''}${st.freezer ? `<li><strong>${t.freezer}:</strong> ${esc(st.freezer)}</li>` : ''}${st.leftovers ? `<li><strong>${t.leftovers}:</strong> ${esc(st.leftovers)}</li>` : ''}</ul></section>` : ''}
    ${r.troubleshoot?.length ? `<section><h2>${t.trouble}</h2><ul>${r.troubleshoot.map(x => `<li><strong>${esc(x.problem)}</strong> ${esc(x.fix)}</li>`).join('')}</ul></section>` : ''}
  </div>` : ''}
  <footer class="pr-foot">${t.from} · souschefen.pages.dev</footer>
</article>`;
  }

  window.Recept = { encode, decode, html, slim };
})();
