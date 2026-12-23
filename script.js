(() => {
    'use strict';
    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const MAIL = 'thomas.fournier@isae-supmeca.fr';
    const LI = 'https://www.linkedin.com/in/thomas-fournier-28489a2b6/';
    const im = (c, n, e = 'png') => Array.from({ length: n }, (_, i) => `image/${c}_${i + 1}.${e}`);
    const G = { design: 'Design & CAD', structures: 'Structures', fluids: 'Fluids', dynamics: 'Dynamics', research: 'Research' };

    /* ---------------- project data (content from the original site) ---------------- */
    const P = [
        {
            id: 'stg2', t: 'Research Internship at Universitat Politècnica de València', g: ['research'],
            s: '5-months research internship at CMT - Clean Mobility & Thermofluids, the research institute of the Universitat Politècnica de València.',
            i: im('STG2', 3), dl: 'Documents/FOURNIER Thomas - Internship Report STG2.pdf',
            c: 'Part of the VEMOD project, aiming to develop a numerical model predicting the ignition delay time (IDT) of an air/fuel mixture in a spark-ignition engine, in order to reduce reliance on costly bench testing.',
            k: ['Chemical kinetics and thermodynamics simulation', 'Numerical modeling and multidimensional interpolation (RBF, GPR)', 'Applied machine learning (neural networks, hyperparameter optimization)', 'Experimental data analysis and post-processing', 'Critical thinking and scientific methodology in a research context', 'Technical English (written and spoken)', 'Teamwork within an international research team'],
            w: ['Python (Cantera, scikit-learn, PyTorch, Optuna)', 'MATLAB', 'C']
        },
        {
            id: 'argp', t: 'Engineering Design Project with ArianeGroup', g: ['design', 'structures'], s: 'Synthesis project (end-of-studies project) carried out in a team of six.', i: im('ARGP', 1),
            c: 'Synthesis project carried out in a team of six, in collaboration with ArianeGroup. ArianeGroup is developing new engines, which requires new handling tools to assemble them. The project consists in imagining, designing and testing new parts that bring solutions to the assembly problems faced by technicians when assembling this new engine.',
            k: ['Analysis of an industrial problem (technicians\' assembly constraints)', 'Design of handling tools and mechanical parts', '3D CAD modeling', 'Virtual testing of parts (finite element simulation)', 'Teamwork and project coordination within a 6-person team'],
            w: ['3DEXPERIENCE', 'Excel', 'Abaqus']
        },
        {
            id: 'prim', t: 'Design of a Wind Turbine', g: ['design'], i: [...im('PRIM', 1, 'jpg'), 'image/PRIM_2.png', 'image/PRIM_3.png'],
            c: 'Group project aiming to design, size, and tolerance a vertical-axis wind turbine according to a given set of technical specifications. The work covered mechanical sizing, an original blade-folding mechanism designed by the team, and geometric tolerancing of the system.',
            k: ['Mechanical sizing and engineering calculations from a technical specification', 'Mechanism design (blade-folding strategy)', 'Geometric dimensioning and tolerancing', '3D CAD modeling and assembly design', 'Teamwork and task coordination within a 3-person team'],
            w: ['Excel (sizing calculations)', 'CATIA V6 (3D design and tolerancing)']
        },
        {
            id: 'mnmf', t: 'Computational Fluid Dynamics (CFD) of Arterial Blood Flow', g: ['fluids'], i: im('MNMF', 4),
            c: 'Group project as part of the MNMF module (Numerical Methods in Fluid Mechanics), studying the impact of arterial diseases — atherosclerosis and aneurysms — on blood flow, mainly in the abdominal aorta, using CFD.',
            k: ['CAD modeling for arterial geometries', 'CFD simulation setup and mesh/flow convergence iteration', 'Analysis of downstream flow quality (post-stenosis and post-aneurysm)', 'Teamwork and task coordination within a 3-person team', 'Data interpretation applied to a biomedical/fluid mechanics context'],
            w: ['3DEXPERIENCE', 'Ansys Fluent']
        },
        {
            id: 'tipe', t: 'Aerodynamic Analysis of a F1 Rear Wing', g: ['fluids', 'research'], s: 'Research project (TIPE)', i: im('TIPE', 1, 'jpg'),
            c: 'Research project (TIPE) carried out in pair, analyzing the airflow around a Formula 1 rear wing, studying the evolution of drag and downforce as a function of the imposed angle of attack.',
            k: ['CFD simulation setup and parameter sweeping (angle of attack)', 'Aerodynamic force analysis (drag and downforce)', 'Autonomous research methodology and result interpretation', 'Scientific presentation of findings'],
            w: ['FluidX3D']
        },
        {
            id: 'bltz', t: 'Natural Convection in a Cavity with the Lattice Boltzmann Method', g: ['fluids'], i: im('BLTZ', 2),
            c: 'Group project carried out in a team of three, using the Lattice Boltzmann Method to study natural convection in a cavity. Two walls of the cavity are held at fixed temperatures (one hot, one cold) while the two other sides are adiabatic, and the evolution of the temperature field is studied through a coupling between heat transfer and fluid flow.',
            k: ['Lattice Boltzmann Method (LBM)', 'Coupled thermal and fluid flow modeling (natural convection)', 'Thermal boundary conditions (imposed temperatures, adiabatic walls)', 'Numerical programming in Python', 'Teamwork within a 3-person team'],
            w: ['Python']
        },
        {
            id: 'cao1', t: 'Design of a Suspension System', g: ['design'], i: im('CAO1', 6),
            c: 'CAD project involving the parametric design of a complete suspension system on NX, allowing key parameters (dimensions, number of holes, shape, etc.) to be adjusted for each component.',
            k: ['Parametric and configurable 3D modeling', 'Mechanical component design (suspension arms, bearings, hub, rim, brake disc, spring)', 'Kinematic constraint management (camber angle adjustment per specification)', 'Autonomous project management from specification to final assembly'],
            w: ['Siemens NX']
        },
        {
            id: 'plas', t: 'Plasticity Analysis of an Automotive Chassis Rail', g: ['structures'], i: im('PLAS', 1),
            s: "Finite element study of a car chassis rail's plastic behavior during a pole-impact crash scenario.",
            c: 'Finite element analysis project studying the crash behavior of a car chassis rail (side member) against a pole impact, using Abaqus to assess elastic and plastic response, potential fracture, and optimal material selection.',
            k: ['Finite element modeling and simulation (FEA)', 'Mesh convergence studies', 'Elastic and plastic material behavior analysis', 'Crash/impact structural analysis', 'Material selection based on mechanical performance'],
            w: ['Abaqus', 'Excel for data analysis']
        },
        {
            id: 'prbe', t: 'Test Bench for Bolted Joints', g: ['design', 'structures'], i: im('PRBE', 1),
            c: 'Engineering design office project (PRBE), carried out in a team of three, aiming to imagine, design, calculate, and size a test bench for bolted assemblies subjected to transverse loads. The work included a state-of-the-art review of existing solutions, the development of several design concepts, CAD modeling and finite element simulation, and ended with a written report and an oral defense.',
            k: ['Design methodology (state of the art, concept generation, solution selection)', 'Mechanical sizing and engineering calculations', 'Bolted joint behavior under transverse loading', '3D CAD modeling and finite element simulation', 'Technical writing and oral presentation (report and defense)', 'Teamwork and project management within a 3-person team'],
            w: ['3DEXPERIENCE (CAD design and finite element simulation)', 'Office package (sizing calculations, written report, oral presentation)']
        },
        {
            id: 'cnls', t: 'Structural Analysis and Design of a Rover', g: ['structures', 'design'], i: im('CNLS', 2),
            c: 'Project carried out in a team of three as part of the CNLS module (Nonlinear Structural Analysis), aiming to design and optimize parts of a rover, namely the wheels and the protective dome of the electronic system, in compliance with a given set of specifications. The work combined CAD design, nonlinear finite element simulation, and material selection to identify the best-performing solution.',
            k: ['Component design and optimization against a technical specification', 'Nonlinear finite element analysis (FEA)', 'Material selection based on performance criteria', '3D CAD modeling', 'Teamwork within a 3-person team'],
            w: ['3DEXPERIENCE (CAD design)', 'Abaqus (nonlinear FE simulation)', 'Granta EduPack (material selection)']
        },
        {
            id: 'dymu', t: 'Simulation of a Monoski Bullet System', g: ['dynamics'], i: im('DYMU', 1),
            c: 'Project carried out in a team of three as part of the DYMU module (Multibody Dynamics), aiming to optimize a monoski bullet system subjected to realistic conditions such as bumps and resonance frequency excitation. The spring and joints were sized accordingly, and the whole simulation was developed in Adams and independently reproduced in Python to compare and validate both numerical approaches.',
            k: ['Multibody dynamics modeling and simulation', 'Dynamic system sizing (spring stiffness, joints)', 'Vibration and resonance analysis', 'Numerical programming and cross-validation of simulation results', 'Teamwork within a 3-person team'],
            w: ['Adams (multibody simulation)', 'Python (independent numerical model for comparison)']
        }
    ];
    const byId = id => P.find(p => p.id === id);
    const tagTxt = p => p.g.map(x => G[x]).join(', ');

    /* ---------------- shell: header, footer, progress, lightbox ---------------- */
    const NAV = [['index', 'Home'], ['aboutme', 'About'], ['resume', 'Resume'], ['projects', 'Projects'], ['contact', 'Contact']];
    function shell() {
        const page = document.body.dataset.page, cur = page === 'project' ? 'projects' : page;
        document.body.insertAdjacentHTML('afterbegin', `
    <a class="skip" href="#main">Skip to content</a><div class="prog"></div>
    <header class="hd"><a class="brand" href="index.html"><img src="image/logo.png" alt="" onerror="this.remove()">FOURNIER Thomas</a>
      <button class="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i></button>
      <nav class="nl" aria-label="Main">${NAV.map(([f, l]) => `<a href="${f}.html"${f === cur ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav></header>`);
        document.body.insertAdjacentHTML('beforeend', `
    <footer class="ft"><span>© Copyright FOURNIER Thomas. All Rights Reserved</span>
      <div><span>Saint-Ouen-Sur-Seine, France</span><a href="mailto:${MAIL}">Email</a><a href="${LI}" target="_blank" rel="noopener">LinkedIn</a></div></footer>
    <button class="up" aria-label="Back to top">↑</button>
    <div class="lb" role="dialog" aria-modal="true" aria-label="Image viewer"><button class="x" aria-label="Close">×</button><button class="p" aria-label="Previous">‹</button><img alt=""><button class="n" aria-label="Next">›</button></div>`);
        const hd = $('.hd'), burger = $('.burger');
        burger.onclick = () => { const o = document.body.classList.toggle('menu-open'); burger.setAttribute('aria-expanded', o); };
        const up = $('.up'), prog = $('.prog'); let last = 0;
        const onScroll = () => {
            const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
            prog.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
            hd.classList.toggle('solid', y > 40);
            hd.classList.toggle('hide', y > last && y > 300 && !document.body.classList.contains('menu-open'));
            up.classList.toggle('show', y > 800); last = y;
            $$('[data-par]').forEach(e => { if (!RM && innerWidth > 900) e.style.transform = `translateY(${y * e.dataset.par}px)`; });
        };
        addEventListener('scroll', onScroll, { passive: true }); onScroll();
        up.onclick = () => scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
    }

    /* page transitions */
    function transitions() {
        const c = $('.curtain');
        const open = () => requestAnimationFrame(() => setTimeout(() => c.classList.remove('on', 'out'), 120));
        document.readyState === 'complete' ? open() : addEventListener('load', open);
        addEventListener('pageshow', e => { if (e.persisted) c.classList.remove('on', 'out'); });
        setTimeout(() => c.classList.remove('on'), 2500);
        document.addEventListener('click', e => {
            const a = e.target.closest('a');
            if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank' || a.hasAttribute('download')) return;
            if (a.origin !== location.origin || !/\.html?$|\/$/.test(a.pathname) || (a.pathname === location.pathname && a.hash)) return;
            e.preventDefault(); document.body.classList.remove('menu-open');
            c.classList.add('on', 'out'); setTimeout(() => location.href = a.href, RM ? 0 : 480);
        });
    }

    /* ---------------- scroll-driven title block: sets --p (0→1) so CSS can zoom the photo and fade the text ---------------- */
    function flow(host) {
        if (RM) return; let t = false;
        const upd = () => { t = false; host.style.setProperty('--p', Math.min(Math.max(scrollY / Math.max(host.offsetHeight, 1), 0), 1).toFixed(3)); };
        addEventListener('scroll', () => { if (!t) { t = true; requestAnimationFrame(upd); } }, { passive: true }); upd();
    }

    /* word-by-word headline reveal (text unchanged, only wrapped) */
    function split(el) {
        let n = 0; const label = el.textContent.replace(/\s+/g, ' ').trim(), out = document.createElement('div');
        const walk = (node, to) => node.childNodes.forEach(ch => {
            if (ch.nodeType === 3) ch.textContent.split(/(\s+)/).forEach(s => {
                if (!s) return; if (/^\s+$/.test(s)) return to.append(' ');
                const w = document.createElement('span'), i = document.createElement('i'); w.className = 'w'; i.textContent = s; i.style.setProperty('--i', n++); w.append(i); to.append(w);
            });
            else if (ch.nodeName === 'BR') to.append(document.createElement('br'));
            else { const c = ch.cloneNode(false); walk(ch, c); to.append(c); }
        });
        walk(el, out); el.setAttribute('aria-label', label); el.textContent = ''; el.append(...out.childNodes); el.classList.remove('rv'); el.classList.add('sp');
    }

    /* ---------------- lightbox ---------------- */
    let lbList = [], lbI = 0;
    function lightbox() {
        const lb = $('.lb'), img = $('img', lb);
        const show = i => { lbI = (i + lbList.length) % lbList.length; img.src = lbList[lbI].src; img.alt = lbList[lbI].alt; };
        window.openLB = (list, i) => { lbList = list; show(i); lb.classList.add('open'); $('.x', lb).focus(); };
        const close = () => lb.classList.remove('open');
        $('.x', lb).onclick = close; $('.p', lb).onclick = () => show(lbI - 1); $('.n', lb).onclick = () => show(lbI + 1);
        lb.onclick = e => { if (e.target === lb) close(); };
        addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(lbI - 1); if (e.key === 'ArrowRight') show(lbI + 1); });
    }

    /* ---------------- pages ---------------- */
    const card = p => `<a class="card rv" href="project-${p.id}.html"><figure><img src="${p.i[0]}" alt="${p.t}" loading="lazy"></figure><h3>${p.t}</h3><p>${tagTxt(p)}</p></a>`;
    const setS = list => list.forEach((c, i) => c.dataset.s = i % 5);

    function home() {
        const f = $('#feat'); f.innerHTML = ['stg2', 'prim', 'mnmf', 'tipe', 'cao1'].map(id => card(byId(id))).join(''); setS($$('.card', f));
    }
    function projects() {
        const bar = $('#filters'), grid = $('#grid');
        bar.innerHTML = [['all', 'All']].concat(Object.entries(G)).map(([k, l], i) => `<button class="chip" data-k="${k}" aria-pressed="${i === 0}">${l}</button>`).join('');
        grid.innerHTML = P.map(p => card(p).replace('class="card rv"', `class="card rv" data-g="${p.g.join(' ')}"`)).join('');
        const cards = $$('.card', grid);
        bar.onclick = e => {
            const b = e.target.closest('.chip'); if (!b) return; const k = b.dataset.k;
            $$('.chip', bar).forEach(x => x.setAttribute('aria-pressed', x === b));
            const vis = cards.filter(c => { const ok = k === 'all' || c.dataset.g.split(' ').includes(k); c.hidden = !ok; return ok; });
            $('#count').textContent = `${vis.length} project${vis.length > 1 ? 's' : ''}`;
        };
    }
    function project() {
        const idx = P.findIndex(p => p.id === document.body.dataset.project), p = P[idx]; if (!p) return;
        document.title = `Thomas Fournier — ${p.t}`;
        const n = P[(idx + 1) % P.length], pv = P[(idx - 1 + P.length) % P.length], one = p.i.length === 1;
        $('#main').innerHTML = `
  <section class="top pd"><a class="back" href="projects.html">← Back to Projects</a>
    <p class="muted" style="margin-bottom:1rem">${tagTxt(p)}</p><h1>${p.t}</h1>${p.s ? `<p class="lede">${p.s}</p>` : ''}
    ${p.dl ? `<a class="btn" href="${encodeURI(p.dl)}" download>Download full report</a>` : ''}</section>
  <section class="stagew wrap"><div class="stage"><img class="si" src="${p.i[0]}" alt="${p.t} – image 1">${one ? '' : `<button class="sp" aria-label="Previous image">‹</button><button class="sn" aria-label="Next image">›</button><span class="sc">1 / ${p.i.length}</span>`}</div>
    ${one ? '' : `<div class="thumbs">${p.i.map((s, i) => `<button class="th" aria-label="Show image ${i + 1}" aria-current="${i === 0}"><img src="${s}" alt="" loading="lazy"></button>`).join('')}</div>`}</section>
  <section class="sec"><div class="wrap pcols">
    <div class="rv"><h2>Context</h2><p>${p.c}</p></div>
    <div class="rv" style="--d:1"><h2>Skills acquired</h2><ul>${p.k.map(x => `<li>${x}</li>`).join('')}</ul></div>
    <div class="rv" style="--d:2"><h2>Software used</h2><ul>${p.w.map(x => `<li>${x}</li>`).join('')}</ul></div></div></section>
  <nav class="pn" aria-label="Other projects"><a href="project-${pv.id}.html"><small>Previous project</small><b>${pv.t}</b></a><a href="project-${n.id}.html"><small>Next project</small><b>${n.t}</b></a></nav>`;
        const list = p.i.map((s, i) => ({ src: s, alt: `${p.t} – image ${i + 1}` })), si = $('.si'), stage = $('.stage'); let cur = 0;
        si.onclick = () => openLB(list, cur);
        if (!one) {
            const ths = $$('.th'), go = i => {
                cur = (i + list.length) % list.length; si.classList.add('swap');
                $('.sc').textContent = `${cur + 1} / ${list.length}`; ths.forEach((t, k) => t.setAttribute('aria-current', k === cur));
                ths[cur].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: RM ? 'auto' : 'smooth' });
                setTimeout(() => { si.onload = () => si.classList.remove('swap'); si.src = list[cur].src; si.alt = list[cur].alt; if (si.complete) si.classList.remove('swap'); }, RM ? 0 : 180);
            };
            $('.sp').onclick = () => go(cur - 1); $('.sn').onclick = () => go(cur + 1); ths.forEach((t, k) => t.onclick = () => go(k));
            let x0 = null; stage.addEventListener('pointerdown', e => x0 = e.clientX);
            stage.addEventListener('pointerup', e => { if (x0 !== null && Math.abs(e.clientX - x0) > 50) go(cur + (e.clientX < x0 ? 1 : -1)); x0 = null; });
            addEventListener('keydown', e => { if ($('.lb.open')) return; if (e.key === 'ArrowLeft') go(cur - 1); if (e.key === 'ArrowRight') go(cur + 1); });
        }
    }

    /* ---------------- boot ---------------- */
    function reveal() {
        const els = $$('.rv,.sp'); if (RM || !('IntersectionObserver' in window)) return els.forEach(e => e.classList.add('in'));
        const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
        els.forEach((e, i) => { if (e.classList.contains('rv') && !e.style.getPropertyValue('--d')) e.style.setProperty('--d', i % 3); io.observe(e); });
    }
    document.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.style.visibility = 'hidden'; }, true);
    document.addEventListener('DOMContentLoaded', () => {
        shell(); transitions(); lightbox();
        const pg = document.body.dataset.page;
        if (pg === 'home') home(); if (pg === 'projects') projects(); if (pg === 'project') project();
        $$('.top').forEach(flow); $$('.top h1,.sec-h h2,.cta h2,.about .big,.tl>h2').forEach(split); reveal();
        $$('[data-copy]').forEach(b => b.onclick = () => navigator.clipboard?.writeText(MAIL).then(() => { b.textContent = 'Email copied'; setTimeout(() => b.textContent = 'Copy email address', 2000); }));
    });
})();