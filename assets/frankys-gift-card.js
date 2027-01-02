/* FRANKY'S gift card reveal v7.23. Needs frankys-gift-three.js loaded first. */
(() => {
  (function() {
    var WRAP = document.getElementById("frankys-gift-wrap");
    if (!WRAP || WRAP.classList.contains("is-failed")) return;
    window.frankysGiftFallback = function(why) {
      WRAP.classList.remove("is-3d");
      WRAP.classList.add("is-failed");
      WRAP.setAttribute("data-failed", String(why && why.message || why || "unknown"));
      setTimeout(function() {
        window.dispatchEvent(new Event("resize"));
      }, 0);
    };
    WRAP.classList.add("is-3d");
    try {
      (function() {
        const IMG = window.GC && window.GC.img || {};
        const TEXDATA = { "": { f: IMG.front, b: IMG.back } };
        const PAPER = IMG.paper;
        const LOGO2 = "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0iVVRGLTgiPz4KPHN2ZyBpZD0iTGF5ZXJfMSIgZGF0YS1uYW1lPSJMYXllciAxIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA3MTYuMTUgMjU0LjY1Ij4KICA8ZGVmcz4KICAgIDxzdHlsZT4KICAgICAgLmNscy0xIHsKICAgICAgICBmaWxsOiAjNTQzZDM0OwogICAgICB9CiAgICA8L3N0eWxlPgogIDwvZGVmcz4KICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik03MDkuMzEsNjYuOTRjLTUuMzEtMS41NC0xMC42My0xLjc1LTE2LjE2LS45NS0xMC43OCwxLjI0LTIwLjQxLDUuMzMtMjkuMjksMTEuNDktNC40NSwzLTcuNjUsNi44NC05LjU1LDExLjg2LTIuNjgsNi45My0xLjQyLDEyLjA4LDQuNDMsMTYuODcsMS44NCwxLjYxLDMuOTcsMi44NSw1LjY0LDQuNDgsMy4zMiwyLjkzLDIuNzUsNi42My0xLjE0LDguNzQtMS44NywxLjA0LTMuOTUsMS42MS02LjA2LDIuMDItNy45MywxLjU4LTExLjg2LTIuNDQtMTkuMDYtNC41OS03LjAxLTItMTcuMTYsNy42MS0xNi4xOCwxMS44LjU0LDMuMjUsNC4wMiw0LjY3LDYuOCw1Ljg0LjUzLjI3LDEyLjk4LDQuOTYsMjYuNDYsMi43NCwxMC43MS0xLjksMjEuMDUtNi45LDI4LjE0LTE0LjMzLDcuNTQtNy44Miw2LjA2LTE3Ljc0LTEuMTUtMjIuODctMi4zNy0xLjg4LTQuNzQtMy43Ni02LjY1LTYuMDItMy4wNS0zLjQ1LTIuMzQtNy4zNCwxLjMtMTAuMjUsMS44My0xLjM3LDMuNzMtMi4wOSw1LjgzLTIuNDksNC44NC0xLjA2LDkuNjktLjYyLDE0LjIyLDEuMzQsNC4yLDIsNy43Mi45MywxMC40Ny0yLjUzLDEuNjEtMS44NCwzLjQtMy41NCw0LjgyLTUuNTIsMi40Mi0zLjQyLDEuNDMtNi4yOS0yLjg2LTcuNjFaIi8+CiAgPHBhdGggY2xhc3M9ImNscy0xIiBkPSJNNjA1LjMxLDQuMTRjLTcuNDgsMS4xOS0xMy4wNCw3LjQ2LTEyLjgzLDE1LjA1LjEsNS4xMi4wMywxMC4yNi0uMzcsMTUuNDMtLjMxLDMuMDItLjQ1LDYuMTcsMi41Nyw3Ljk4LDMuMTksMS43OCw1Ljk2LS4wMyw4LjQtMS44LDguODMtNi42NSwxMS41Ny0xNS45LDExLjE5LTI0Ljk2LS40OS00LjI1LTEuMTItNi44Mi0yLjcxLTkuMTItMS40My0yLjMyLTMuNS0zLjA3LTYuMjYtMi41OVoiLz4KICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik01OTcuMzksMTI5LjAxYy0xMS42MiwxLjE3LTI1Ljk1LDUuOTctMzEuMzUuOC0yLjkzLTIuNDgtMS41OS02LjYtLjI2LTkuNCwxLjUxLTIuNjYsMTEuODctMTQuNzcsMTguOTQtMjUuMTksMS41Ny0yLjE3LDUuNDEtMTMuMzctMi45OC0xNC4zOC04LjM5LTEuMDItMTEuOTUsNC4wMy0xNC43OCw4LjE2LTMuNTgsNC44OC0xOS4wOCwyNS4zNy0yNCwzMC4wNy04LjM0LDguMDgtMzAuNzEsMTkuMjYtMzYuMDYsMTEuNjEtMy4xNi00LjQzLTEuMi04Ljk2LDEuNTEtMTIuNzUsMy43LTUuMjMsOC4zMy05LjU3LDEzLjM0LTEzLjQ1LDYuMDQtNSwxMy43Ni04LjM3LDE1LjM4LTEzLjAzLDEuNTMtMy45OC0uNzQtNi4zNy00Ljg3LTYuMzktNS4zLS4wNS0xMS4yMSwxLjc5LTE1Ljg3LDQuNDgtNC41MywyLjM0LTcuNzYsNS44Ni0xMS4xNCw5LjU2LTguNjksOS4yOC0xOC4wMywyMC4xMi0yMS44OSwzMi42NC0xLjE0LDMuNzYtMS4zNCw3LjAzLS44NSw5Ljg3LTcuNzgsMS0xOS4yOSwzLjcxLTI4LjA5LDEuNzQtNS4wOS0xLjA3LTguNTgtNC4xNC0xLjYxLTguMjUsNC44Mi0yLjcxLDkuNDUtNS41NiwxMy4zLTkuNDgsNC43Ny00LjUyLDcuNzktMTAsNy44My0xNi43OS4wMy02Ljk1LTMuNzEtMTAuNjYtMTAuNjctMTAuNjktNi4xMi4wNC0xMi4xLDEuMjMtMTcuNzksMy41NC00LjQsMi04Ljc5LDQuMTYtMTMuMTksNi4xNi0yLjE5LDEuMDgtNC4yMiwyLjE0LTYuNDEsMy4yMi0yLjIxLjkyLTUuMzQtLjM4LTMuNTQtMy40LDEuMS0xLjk1LDEyLjcxLTE3LjUyLDIwLjg1LTI4LjcyLDItMi43MSw4LjYtMTAuMSw1LjExLTE0LjQ5LTEuOTItMi4yNi0xMS4yLTIuMzUtMjAuMTcsNS45Ny00LjA1LDMuNjEtNDcuODYsNzAuMDYtNTEuODEsNzUuOTgtMS45MSwyLjk3LTQuODQsNi4xNS02LjkyLDkuMi0uMzEsMC0uNi0uMDMtLjkyLS4wMi01LjI3LjI4LTE0LjE5LDEuOC0xOS4xMSwyLjItNC45Mi40LTE0LjQ3Ljg0LTkuMDQtOS41NSw1LjQtMTAuNTUsMTMuOTYtMTguMTYsMTUuNjktMjguOTUsMS44OC0xMC45Ny0xMC44OS04LjM0LTE4Ljc2LTYuMjgtNy43MSwyLjA1LTIyLjU0LDExLjIxLTI2LjEzLDEzLjExLTMuNjEsMS43NC01Ljc1LjMzLTYuMDctLjk2LS4zMy0xLjQ1LjkyLTYuNC43Mi05LjUyLS4xOS0zLjEyLTQuNDctNS43Ny05Ljg1LTYuNDgtNS4zNi0uNTQtMTQuMDYsNy4yNS0xNS43LDEwLjI1LTEuNjYsMi44NCw0LjA1LDQuOTksMi4xNSwxMC4wMS0xLjY4LDQuNjEtMjMuMDIsMzMuNjgtMjYuNTYsMzkuMy01LjY1LjctMTEuNTYsMS4zNC0xMy45MSwxLjI3LTExLjEzLS4zNy0xMi43OC00LjY1LTUuNDMtMTQuMSw3LjUzLTkuMzEsMTUuMzktMTguNjYsMTYuODEtMjIuMTMsMS44Mi00LjM1LTYuNzQtOS42NS0xMy40NC0xMC4zNy02LjcyLS44OC0zNi42MiwxLjA4LTU2LjQ4LDEzLjk2LTE5LjcyLDEyLjctMjcuNjgsMjguMzUtMjYuNjYsMzcuMTcsMSw4LjY2LDUuMjgsMTUuNjEsMTMuMzYsMTYuODMsOC4wOCwxLjIyLDIxLjUtLjE2LDI5Ljk1LTUuNzcsOC4yOS01LjU5LDExLjQ4LTMuODEsMTcuMDItMS42Myw1Ljg5LDIuMywzNi42MywxLjksNTEuNzItNC45NywxLjY4LS44MiwzLjQ5LTMuMjMsNC4xOS01LjY4LDMuNTMtNC40Myw4LjYtMTIuMjQsMTYuNzEtMjAuOSw5LjcyLTEwLjM5LDI1LjkxLTE2LjM5LDM0LjUtMTYuNTYsOC40LS4zMSwzLjQ3LDguNTQtNS44NiwxOS41NC05LjMyLDExLTEuMjMsMTUuMiwxLjIzLDE2LjQxLDIuNDYsMS4yMSw1LjMsMi44NiwyOC40OS4xOSwxMi42LTEuNDUsMTguOTYtMy40MSwyMi40OS01LjUyLDMuNjMsMS40OSw5LjAxLjE4LDEyLjM3LTEuODEsNC42Ni0yLjY5LDEwLjA0LTEzLjQsMTUuOTgtMjAuNzEsMTAuMzItMTIuNDQsMTEuOTYtMTEuMTQsMjUuOC0xOC44NiwyLjY0LTEuNDYsMTcuOTMtMTEsMTkuNTMtNS43My43OSwyLjU2LTEuMDQsMy45My0yLjUyLDUuNDItNy41MSw2LjY2LTIwLjg2LDEyLjgzLTIyLjc5LDE0LjcxLTkuNjEsOC41NSw2LjAxLDE0Ljg2LDEzLjM0LDE2LjY3LDEwLjA3LDIuNjQsMjEuNzgsMy43OCwzNS4wMiwyLjI1LDkuNDgtMS4wOSwxOC4yLTQuMTQsMjMuMjMtNy4wMywxLjU3LjY5LDMuMjgsMS4yNiw1LjI3LDEuNTksNC44OS43NiwxMi4yLS40MSwxNS44NS0uMzQsMTEuNTktLjAxLTMuNDEsOS4xNi03LjM5LDExLjk0LTcuNDksNS4zMy0xNC4yNCwxMS40MS0xOC45NiwxOS4yMy0yLjI0LDMuNTctMy42NCw3LjItMy4xNywxMS4yOS4yOSwzLjk0LDIuOTIsNi42MSw2LjkzLDYuOTgsMi41MS4yMSw4LjQ0LjAyLDE3LjU1LTcuMTUsOS4xLTcuMTcsMTUuMDEtMTcuNjIsMjcuNzktMzEuNjcsNi42Mi03LjIyLDE0LjUzLTEzLjI2LDIzLjQxLTE1LjExLDIuNTgtLjYzLDE2LjY2LTEuOTIsMjUuNzctMy4zLDkuMTMtMS4yMiwxNC4xMy0yLjI5LDE3LjUyLTQuNSw1LjI1LTMuMjUsOC4xNy0xMi4zNi0zLjYyLTExLjMzWk0yMjIuNjQsMTQzLjZjLTYuODIsOS43Mi0xMy4xLDE4LjM5LTIzLjEyLDI0Ljg0LTQuMDIsMi40NS04LjM3LDMuNDUtMTIuOTgsMy42NS0yLjQ3LjEyLTQuODUtLjQzLTYuOTgtMS42OC05LjQ3LTYuMDItMi45OC0xNC4zOCw4LjgyLTIyLjUzLDExLjgyLTcuOTgsMjIuNjItOS4wNiwyNi4zNi05LjY2LDMuOS0uNjIsMTAuMTgsMi4xNCw3LjksNS4zOFoiLz4KICA8cGF0aCBjbGFzcz0iY2xzLTEiIGQ9Ik0xNjUuOTMsMTM4LjM5YzEuOTUtMy4yLjY1LTUuODctMy40LTYuNTYtNC43Mi0uNzgtOS42LS4wNS0xNC4yNSwxLjMxLTUuNzcsMS42Ni0xMS4yNCw0LjQ0LTE2Ljc1LDYuOS0zLjEzLDEuNTItNS41Mi45Ny04LjEyLTEuNTUtNS40MS01LjMzLTkuNzUtNS42Ni0xNi4xMy0yLjExLTQuOTgsMi43My02Ljk3LDUuNi01LjUxLDExLjA2LDEuNzcsNi43NS0uMDYsMTIuNDItMy4yMSwxOC4wOC0zLjg0LDYuOS02LjQyLDEwLjM0LTEwLjk3LDE2LjgyLTEuNSwyLjE3LTMuMDcsNC40NS0zLjkzLDcuMDEtMy4xNy40LTYuMTEuNzYtOC40MywxLjAzLTYuNTMuNzUtMjEuOTQsMi4wMy0yNC4xOS0xLjY4LTEuODctMy4yNi0uMTYtOC41OSwyLjYtMTEuODgsMTAuNzctMTIuODMsMjUuOTEtMjIuMTgsMzMuNDUtMzcuMTIsMi4xNi00LjIyLDMuNzYtOS4wNCwzLjIxLTEzLjc4LTEuMzctMTAuNDMtMTEuNDQtMTQuNTctMTkuOTQtOS4yOC0xMC45NSw2Ljg5LTI1Ljk5LDM3LjI1LTMxLjA1LDQ2LjQ0LTguNjEsMTUuNzItMTQuMzUsMjkuMTMtMTguNiwzMi40My0zLjQ5LDIuNzItNi4yOCw1Ljg1LTUuOTEsMTAuNDUuMzcsNi4wOC0uNjMsMTAuMzMtMy45OCwxNS42OC0yLjYzLDQuNDQtNS43OSw4LjYxLTcuMzksMTMuNDMtMS4zNiwzLjk2LTEuNDMsOS4xLDEuNzQsMTIuMjEsNi4xNiw2LjA3LDE1LjI1LDMuMDQsMjAuMDMtMi44MSwzLjkyLTQuNzYsNi41OC0xMC4zNiw4LjAzLTE2LjQ4Ljc5LTMuMjMsMS4yMS02Ljc2LDIuMzItMTAuMDMsNC45My0xMC4zMyw5LjQtMTAuMzUsMzYuNjItMTMuOTksNy42OC0uODksMjEuNTYtMi40OSwyMS41Ni0yLjQ5LDMuNzItLjc2LDE4LjAyLTMuMDcsMTUuMzMtMTIuMDMtLjcxLTIuMjgtMy43OC0yLjYtNS45NC0yLjU0LjAyLS4wMy4wNC0uMDYuMDYtLjA5LDQuMTgtNi43Nyw2LjI0LTEwLjQ4LDEwLjQ0LTE3LjA5LDMuMjEtNS4xNyw3LjM1LTkuNDUsMTIuMzgtMTMuMTgsNS45Ni00LjMzLDEyLjYzLTYuNzUsMjAuMzEtNi4xNSwyLjM0LjIzLDQuODEuMTEsNi4zMi4yNiwzLjEtLjM2LDUuMDEtMS4wNyw2LjQ3LTIuNzMsMi40Ni0zLjEsNC45MS02LjE5LDYuODQtOS41NloiLz4KPC9zdmc+";
        const E = {};
        (function() {
          E.colour = "";
          E.stage = document.getElementById("stage");
          const r = E.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
          {
            let lostTimer = 0;
            r.domElement.addEventListener("webglcontextlost", (ev) => {
              ev.preventDefault();
              lostTimer = setTimeout(() => (window.frankysGiftFallback || function() {
              })("graphics context lost"), 3e3);
            });
            r.domElement.addEventListener("webglcontextrestored", () => clearTimeout(lostTimer));
          }
          r.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          r.outputEncoding = THREE.sRGBEncoding;
          r.shadowMap.enabled = true;
          r.shadowMap.type = THREE.PCFSoftShadowMap;
          E.stage.appendChild(r.domElement);
          const scene = E.scene = new THREE.Scene();
          scene.background = new THREE.Color("#EBE9D1");
          E.camera = new THREE.PerspectiveCamera(30, 1, 0.1, 400);
          E.aniso = r.capabilities.getMaxAnisotropy();
          E.setCamera = function(el, dist, target, fit) {
            E.cam = { el: el * Math.PI / 180, dist, target: new THREE.Vector3(...target), fit };
            const c = E.cam;
            E.camera.position.set(c.target.x, c.target.y + dist * Math.sin(c.el), c.target.z + dist * Math.cos(c.el));
            E.camera.lookAt(c.target);
            E.resize();
          };
          E.resize = function() {
            const w = E.stage.clientWidth, h = E.stage.clientHeight;
            r.setSize(w, h, false);
            E.camera.aspect = w / h;
            const tight = Math.max(0, Math.min(1, (920 - h) / 320)), zoom = 1 + 0.22 * tight;
            if (E.cam) {
              const [fw, fh] = E.cam.fit, d = E.cam.dist;
              E.camera.fov = Math.max(2 * Math.atan(fh * zoom / 2 / d), 2 * Math.atan(fw * zoom / 2 / d / E.camera.aspect)) * 180 / Math.PI;
            }
            const lift = Math.round(h * (0.07 * tight + (w / h < 0.8 ? 0.05 : 0)));
            if (lift > 0) E.camera.setViewOffset(w, h, 0, lift, w, h);
            else E.camera.clearViewOffset();
            E.camera.updateProjectionMatrix();
            if (E.onResize) E.onResize(w, h);
          };
          window.addEventListener("resize", () => E.resize());
          scene.add(new THREE.HemisphereLight(16775920, 14209723, 0.5));
          const sun = E.sun = new THREE.DirectionalLight(16774374, 0.52);
          sun.position.set(-3.5, 14, -2);
          sun.castShadow = true;
          sun.shadow.mapSize.set(2048, 2048);
          sun.shadow.radius = 6;
          sun.shadow.bias = -4e-4;
          Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 40 });
          scene.add(sun);
          (function() {
            const S = 512, c = document.createElement("canvas");
            c.width = c.height = S;
            const g = c.getContext("2d");
            g.fillStyle = "#EBE9D1";
            g.fillRect(0, 0, S, S);
            let seed = 7;
            const rn = () => {
              seed = seed * 16807 % 2147483647;
              return seed / 2147483647;
            };
            for (let y = 0; y < S; y += 2) {
              g.fillStyle = `rgba(${rn() < 0.5 ? 255 : 120},${rn() < 0.5 ? 250 : 110},${rn() < 0.5 ? 235 : 90},${0.035 * rn()})`;
              g.fillRect(0, y, S, 1);
            }
            for (let x = 0; x < S; x += 2) {
              g.fillStyle = `rgba(110,100,80,${0.04 * rn()})`;
              g.fillRect(x, 0, 1, S);
            }
            for (let i = 0; i < 2500; i++) {
              g.fillStyle = `rgba(90,80,60,${0.05 * rn()})`;
              g.fillRect(rn() * S, rn() * S, 1 + rn() * 10, 1);
            }
            const t = new THREE.CanvasTexture(c);
            t.wrapS = t.wrapT = THREE.RepeatWrapping;
            t.repeat.set(26, 26);
            t.anisotropy = E.aniso;
            t.encoding = THREE.sRGBEncoding;
            const m = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ map: t, roughness: 1, metalness: 0 }));
            m.rotation.x = -Math.PI / 2;
            m.receiveShadow = true;
            scene.add(m);
          })();
          E.rr = function(w, h, rad) {
            const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
            s.moveTo(x + rad, y);
            s.lineTo(x + w - rad, y);
            s.quadraticCurveTo(x + w, y, x + w, y + rad);
            s.lineTo(x + w, y + h - rad);
            s.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
            s.lineTo(x + rad, y + h);
            s.quadraticCurveTo(x, y + h, x, y + h - rad);
            s.lineTo(x, y + rad);
            s.quadraticCurveTo(x, y, x + rad, y);
            return s;
          };
          E.ease = (t) => {
            t = Math.min(Math.max(t, 0), 1);
            return t * t * (3 - 2 * t);
          };
          E.easeOut = (t) => {
            t = Math.min(Math.max(t, 0), 1);
            return 1 - Math.pow(1 - t, 3);
          };
          E.backOut = (t, c = 1.5) => {
            t = Math.min(Math.max(t, 0), 1);
            return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
          };
          E.seed = function(s) {
            return (a, b) => {
              s = s * 16807 % 2147483647;
              return a + (b - a) * s / 2147483647;
            };
          };
          E.deg = (d) => d * Math.PI / 180;
          E.loader = new THREE.TextureLoader();
          E.tex = function(src) {
            const t = E.loader.load(src, (tx) => {
              if (E.renderer.initTexture) E.renderer.initTexture(tx);
            }, void 0, (err) => (window.frankysGiftFallback || function() {
            })("image: " + src));
            t.encoding = THREE.sRGBEncoding;
            t.anisotropy = E.aniso;
            return t;
          };
          const CW = E.CW = 5, CH = E.CH = CW * 1048 / 1600, T = E.T = 0.075;
          const shape = E.rr(CW, CH, 0.33);
          function capGeo(back) {
            const g = new THREE.ShapeGeometry(shape, 24);
            if (back) g.rotateY(Math.PI);
            const p = g.attributes.position, uv = g.attributes.uv;
            for (let i = 0; i < p.count; i++) uv.setXY(i, back ? (CW / 2 - p.getX(i)) / CW : (p.getX(i) + CW / 2) / CW, (p.getY(i) + CH / 2) / CH);
            g.translate(0, 0, back ? -T / 2 - 0.016 : T / 2 + 0.016);
            g.rotateX(-Math.PI / 2);
            return g;
          }
          const body = new THREE.ExtrudeGeometry(shape, { depth: T, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2, curveSegments: 24 });
          body.translate(0, 0, -T / 2);
          body.rotateX(-Math.PI / 2);
          const gF = capGeo(false), gB = capGeo(true), mats = {};
          const mEdge = new THREE.MeshStandardMaterial({ color: "#F1ECE1", roughness: 0.6, transparent: true });
          function cardMats(v) {
            if (!mats[v]) {
              const mk = (src) => {
                const m = new THREE.MeshPhysicalMaterial({ map: E.tex(src), roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35, transparent: true });
                return m;
              };
              mats[v] = [mk(TEXDATA[v].f), mk(TEXDATA[v].b)];
            }
            return mats[v];
          }
          E.card = function(v) {
            if (v === void 0) v = E.colour;
            const [mf, mb] = cardMats(v), g = new THREE.Group();
            for (const [geo, m] of [[body, mEdge], [gF, mf], [gB, mb]]) {
              const me = new THREE.Mesh(geo, m);
              me.castShadow = true;
              me.receiveShadow = true;
              g.add(me);
            }
            scene.add(g);
            return g;
          };
          E.shadows = function(obj, on) {
            obj.traverse((m) => {
              if (m.isMesh) m.castShadow = on;
            });
          };
          E.flat = function(canvasOrTex, w, h, opts = {}) {
            const t = canvasOrTex.isTexture ? canvasOrTex : new THREE.CanvasTexture(canvasOrTex);
            t.encoding = THREE.sRGBEncoding;
            t.anisotropy = E.aniso;
            const m = new THREE.MeshStandardMaterial({ map: t, roughness: opts.rough || 0.9, transparent: true, alphaTest: 0.02, side: THREE.DoubleSide });
            const me = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
            me.rotation.x = -Math.PI / 2;
            me.castShadow = opts.cast !== false;
            me.receiveShadow = true;
            me.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: 0.5 });
            const g = new THREE.Group();
            g.add(me);
            scene.add(g);
            g.material = m;
            g.texture = t;
            return g;
          };
          E.canvas = (w, h) => {
            const c = document.createElement("canvas");
            c.width = w;
            c.height = h;
            return c;
          };
          E.img = (src) => new Promise((res) => {
            const i = new Image();
            i.crossOrigin = "anonymous";
            i.onload = () => res(i);
            i.onerror = () => (window.frankysGiftFallback || function() {
            })("image: " + src);
            i.src = src;
          });
        })();
        (function() {
          const HOST = document.getElementById("frankys-gift"), WRAP2 = document.getElementById("frankys-gift-wrap"), GC = window.GC || {}, OPT = GC.opt || {}, TT = GC.t || {}, FONT = GC.fonts || {};
          const fam = (n, f2) => (n ? '"' + String(n).replace(/"/g, "") + '"' : "") + (n && f2 ? ", " : "") + (f2 || (n ? "" : "sans-serif")), FAMH = fam(FONT.h, FONT.hf), FAMT = fam(FONT.t, FONT.tf);
          const fontH = (sz) => `${FONT.hs || "normal"} ${FONT.hw || 500} ${Math.round(sz)}px ${FAMH}`, fontT = (sz) => `${FONT.ts || "normal"} ${FONT.tw || 400} ${Math.round(sz)}px ${FAMT}`;
          const unescapeText = (() => {
            const ta = document.createElement("textarea");
            return (s) => {
              if (typeof s !== "string" || s.indexOf("&") < 0) return s;
              ta.innerHTML = s;
              return ta.value;
            };
          })();
          const tr = (k, d, vars) => {
            let v = typeof TT[k] === "string" && TT[k].trim() && !/translation missing/i.test(TT[k]) ? unescapeText(TT[k]) : d;
            for (const [a, b2] of Object.entries(vars || {})) v = v.split("[" + a + "]").join(b2);
            return v;
          };
          const str = (v) => typeof v === "string" ? v.replace(/<[^>]*>/g, "").replace(/&amp;/g, "&").replace(/&#39;/g, "'").trim() : "";
          const TO = str(GC.to).slice(0, 40), FROM = str(GC.from).slice(0, 40), MSG = str(GC.msg).slice(0, 300);
          const AMTSTR = str(GC.amount), AMT = AMTSTR.replace(/[^0-9.]/g, ""), BAL = str(GC.balance), CODE = str(GC.code), CODE_SHOW = str(GC.codeFormatted) || CODE;
          const EXP = str(GC.expires), PASS = str(GC.pass), EXPIRED = !!GC.expired, DISABLED = GC.enabled === false;
          let SHOP = str(GC.shop) || "https://frankys.com.au";
          if (!/^https:\/\//.test(SHOP)) SHOP = "https://frankys.com.au";
          E.setCamera(62, 30, [0, 0, 0.2], [7.8, 10.4]);
          const T = E.T, Y = new THREE.Vector3(0, 1, 0), X = new THREE.Vector3(1, 0, 0), Z = new THREE.Vector3(0, 0, 1);
          const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
          const buzz = (p) => {
            try {
              navigator.vibrate && navigator.vibrate(p);
            } catch (_) {
            }
          };
          const css = document.createElement("style");
          css.textContent = `
#frankys-gift #reveal .wallet{display:inline-flex;vertical-align:middle;margin:.25em;line-height:0} #frankys-gift #reveal .wallet img{display:block;height:45px;width:auto}

#frankys-gift{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
#frankys-gift #reveal{-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}

#frankys-gift .ui{position:absolute;left:0;right:0;text-align:center;color:rgb(var(--text-color));pointer-events:none;transition:opacity .7s ease, transform .7s ease}
#frankys-gift .ui button,#frankys-gift .ui a{pointer-events:auto}
#frankys-gift .hide{opacity:0;transform:translateY(16px);visibility:hidden}
#frankys-gift #cue{bottom:var(--frankys-cue-bottom,5%);font-family:var(--text-font-family);font-weight:var(--text-font-weight);font-style:var(--text-font-style);font-size:clamp(15px,2.6vmin,24px)}
#frankys-gift #cue .arrow{display:inline-block;animation:frankys-bob 1.2s ease-in-out infinite;margin-right:.4em}
@keyframes frankys-bob{0%,100%{transform:translateY(3px)}50%{transform:translateY(-5px)}}
#frankys-gift .btn{display:inline-block;background:rgb(var(--button-background-primary));color:rgb(var(--button-text-primary));border:1.5px solid rgb(var(--button-background-primary));border-radius:var(--button-border-radius);font:var(--button-font);text-transform:var(--button-text-transform);letter-spacing:var(--button-letter-spacing);padding:1.05em 1.9em;margin:.25em;cursor:pointer;text-decoration:none}
#frankys-gift .btn:focus-visible,#frankys-gift #reveal a:focus-visible,#frankys-gift .skip:focus{outline:3px solid rgb(var(--text-color));outline-offset:3px}
#frankys-gift .skip{position:absolute;left:12px;top:12px;transform:translateY(calc(-100% - 20px));z-index:10;background:#FFFAF4;color:#503D35;font-family:var(--text-font-family);font-weight:var(--text-font-weight);font-style:var(--text-font-style);font-size:16px;padding:.6em 1em;border:1.5px solid #503D35;text-decoration:none}
#frankys-gift .skip:focus{transform:none}
#frankys-gift .sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
#frankys-gift #cuebtn{margin-top:.6em}
@media (prefers-reduced-motion: reduce){#frankys-gift #cue .arrow{animation:none}#frankys-gift .ui{transition:none}}
#frankys-gift .btn.ghost{background:transparent;color:rgb(var(--button-background-primary))}
#frankys-gift #from{bottom:12%;padding:0 7%}
#frankys-gift #from .who{font-family:var(--text-font-family);font-weight:var(--text-font-weight);font-style:var(--text-font-style);font-size:clamp(15px,2.6vmin,26px);margin-bottom:.3em}
#frankys-gift #from .msg{font-family:var(--heading-font-family);font-weight:var(--heading-font-weight);font-style:var(--heading-font-style);text-transform:var(--heading-text-transform);font-size:clamp(26px,5vmin,54px);line-height:1.2;max-width:22em;margin:0 auto}
#frankys-gift #reveal{bottom:0;padding:0 5% 4%;max-height:100%;overflow-y:auto;box-sizing:border-box}
@media (max-height:560px){#frankys-gift #reveal{padding-top:2.2em;background:linear-gradient(to bottom,rgba(235,233,209,0) 0,rgba(235,233,209,.94) 2.2em)}}
#frankys-gift #reveal h1:focus{outline:none}
#frankys-gift #reveal h1{font-family:var(--heading-font-family);font-weight:var(--heading-font-weight);font-style:var(--heading-font-style);text-transform:var(--heading-text-transform);letter-spacing:var(--heading-letter-spacing);font-size:clamp(26px,5.4vmin,60px);margin:0 0 .2em}
#frankys-gift #reveal .sub{font-family:var(--text-font-family);font-weight:var(--text-font-weight);font-style:var(--text-font-style);font-size:clamp(15px,2.6vmin,26px);margin:0 0 .7em}
#frankys-gift #reveal .sub b{font-family:var(--heading-font-family);font-weight:var(--heading-font-weight);font-style:var(--heading-font-style);text-transform:var(--heading-text-transform);font-weight:normal}
#frankys-gift #reveal .facts{font-family:var(--text-font-family);font-weight:var(--text-font-weight);font-style:var(--text-font-style);font-size:clamp(14px,2vmin,18px);margin:0 0 .5em}
#frankys-gift .qrdlg{border:1.5px solid rgb(var(--text-color));border-radius:var(--button-border-radius);background:#FFFAF4;color:rgb(var(--text-color));padding:24px;text-align:center;max-width:calc(100vw - 48px)} #frankys-gift .qrdlg::backdrop{background:rgba(80,61,53,.45)} #frankys-gift .qrbox{display:inline-block;padding:12px;background:#fff;line-height:0} #frankys-gift .qrbox img,#frankys-gift .qrbox canvas{display:block;width:200px;height:200px} #frankys-gift .qrcap{margin:14px 0 16px;font-size:15px} #frankys-gift #reveal .code{font-family:var(--heading-font-family);font-weight:var(--heading-font-weight);font-style:var(--heading-font-style);text-transform:var(--heading-text-transform);font-size:clamp(16px,2.6vmin,24px);letter-spacing:.06em;margin:0 0 .7em;pointer-events:auto;user-select:all;-webkit-user-select:all}
#frankys-gift #reveal .plainmsg{font-family:var(--text-font-family);font-weight:var(--text-font-weight);font-style:var(--text-font-style);font-size:clamp(14px,2vmin,18px);margin:0 auto .5em;max-width:34em}
#frankys-gift #reveal .small{font-family:var(--text-font-family);font-weight:var(--text-font-weight);font-style:var(--text-font-style);font-size:clamp(14px,1.9vmin,17px);margin-top:.7em}
#frankys-gift #reveal .small a{color:inherit;pointer-events:auto;cursor:pointer;text-decoration:underline}
#frankys-gift #toast{position:fixed;left:50%;bottom:calc(20px + env(safe-area-inset-bottom, 0px));transform:translateX(-50%);z-index:2147483000;width:max-content;max-width:min(440px, calc(100vw - 32px));border:1.5px solid #EBE9D1;box-shadow:0 6px 20px rgba(0,0,0,.25);box-sizing:border-box;text-align:center;line-height:1.4;background:#503D35;color:#EBE9D1;font-family:var(--text-font-family);font-weight:var(--text-font-weight);font-style:var(--text-font-style);font-size:15px;padding:.6em 1.1em;opacity:0;transition:opacity .3s;pointer-events:none}`;
          document.head.appendChild(css);
          function legacyCopy(t) {
            return new Promise((res, rej) => {
              const ta = document.createElement("textarea");
              ta.value = t;
              ta.setAttribute("readonly", "");
              ta.style.cssText = "position:fixed;top:0;left:0;width:1px;height:1px;opacity:0;font-size:16px";
              document.body.appendChild(ta);
              ta.focus({ preventScroll: true });
              ta.select();
              try {
                ta.setSelectionRange(0, t.length);
              } catch (_) {
              }
              let ok = false;
              try {
                ok = document.execCommand("copy");
              } catch (_) {
              }
              ta.remove();
              ok ? res() : rej();
            });
          }
          function copyText(t) {
            if (navigator.clipboard && window.isSecureContext) {
              return navigator.clipboard.writeText(t).catch(() => legacyCopy(t));
            }
            return legacyCopy(t);
          }
          function selectCode() {
            const c = HOST.querySelector("#reveal .code");
            if (!c) return;
            try {
              const r = document.createRange();
              r.selectNodeContents(c);
              const lab = c.querySelector(".sr");
              if (lab) r.setStartAfter(lab);
              const sel = getSelection();
              sel.removeAllRanges();
              sel.addRange(r);
            } catch (_) {
            }
            c.scrollIntoView({ block: "center", behavior: "smooth" });
          }
          function el(tag, cls, text, parent) {
            const e = document.createElement(tag);
            if (cls) e.className = cls;
            if (text != null) e.textContent = text;
            (parent || HOST).appendChild(e);
            return e;
          }
          const skip = el("a", "skip", tr("skip", "Skip the animation and show my gift card"));
          skip.href = "#reveal";
          const live = el("div", "sr");
          live.setAttribute("role", "status");
          live.setAttribute("aria-live", "polite");
          const say = (t) => {
            live.textContent = "";
            setTimeout(() => live.textContent = t, 60);
          };
          E.renderer.domElement.setAttribute("aria-hidden", "true");
          const hint = el("div", "ui");
          hint.id = "cue";
          let hintAction = null;
          function setHint(arrow, txt, btnText, action) {
            hint.textContent = "";
            const line = el("div", null, null, hint);
            if (arrow) {
              const a = el("span", "arrow", arrow, line);
              a.setAttribute("aria-hidden", "true");
            }
            line.appendChild(document.createTextNode(txt));
            hintAction = action || null;
            if (btnText) {
              const bt = el("button", "btn", btnText, hint);
              bt.id = "cuebtn";
              bt.style.pointerEvents = "auto";
              bt.addEventListener("click", (e) => {
                e.stopPropagation();
                hintAction && hintAction();
              });
            }
            hint.classList.remove("hide");
          }
          const toast = el("div");
          toast.id = "toast";
          function showToast(t, ms) {
            toast.textContent = t;
            toast.style.opacity = 1;
            clearTimeout(showToast.h);
            showToast.h = setTimeout(() => toast.style.opacity = 0, ms || 2200);
          }
          const fromBox = el("div", "ui hide");
          fromBox.id = "from";
          if (FROM) el("div", "who", tr("from_label", "From [from]", { from: FROM }), fromBox);
          if (MSG) el("div", "msg", MSG, fromBox);
          const rev = el("div", "ui hide");
          rev.id = "reveal";
          const h1 = el("h1", null, TO ? tr("heading_name", "[name], you've been gifted.", { name: TO }) : tr("heading", "You've been gifted."), rev);
          h1.tabIndex = -1;
          const sub = el("p", "sub", null, rev);
          const amtSpan = document.createElement("b");
          const fmtAmt = (v) => AMTSTR.replace(/[0-9][0-9.,]*/, String(v));
          {
            const line = FROM ? tr("card_line_from", "A [amount] FRANKY'S gift card from [from].", { from: FROM }) : tr("card_line", "A [amount] FRANKY'S gift card.");
            const parts = line.split("[amount]");
            sub.appendChild(document.createTextNode(parts[0]));
            if (parts.length > 1) {
              amtSpan.textContent = AMT ? fmtAmt(0) : AMTSTR;
              sub.appendChild(amtSpan);
              sub.appendChild(document.createTextNode(parts.slice(1).join("")));
            }
          }
          const facts = [];
          if (EXPIRED || DISABLED) facts.push(tr("expired", "This gift card has expired or has been disabled."));
          else {
            if (OPT.balanceLine !== false && BAL) facts.push(tr("balance", "Remaining amount: [balance]", { balance: BAL }));
            facts.push(EXP ? tr("valid_until", "Valid until [date]", { date: EXP }) : tr("no_expiry", "No expiry date"));
          }
          if (MSG) {
            const pm = el("p", "plainmsg", null, rev);
            pm.textContent = tr("message_label", "Message:") + " \u201C" + MSG + "\u201D";
          }
          const factsEl = el("p", "facts", facts.join(" \xB7 "), rev);
          if (CODE) {
            const cd = el("p", "code", null, rev);
            const lab = el("span", "sr", tr("code_label", "Gift card code") + ": ", cd);
            cd.appendChild(document.createTextNode(CODE_SHOW));
          }
          const btns = el("div", null, null, rev);
          const shopA = el("a", "btn", tr("shop", "Start shopping"), btns);
          shopA.href = SHOP;
          shopA.target = "_top";
          if (CODE) {
            const cb = el("button", "btn ghost", tr("copy", "Copy code"), btns);
            cb.addEventListener("click", (e) => {
              e.stopPropagation();
              copyText(CODE).then(() => {
                showToast(tr("copied", "Code copied"));
                say(tr("copied", "Code copied"));
              }, () => {
                selectCode();
                showToast(tr("copy_manual", "Press and hold the code to copy it"));
                say(tr("copy_manual", "Press and hold the code to copy it"));
              });
              buzz(10);
            });
          }
          {
            const pb = el("button", "btn ghost", tr("print", "Print"), btns);
            pb.type = "button";
            pb.addEventListener("click", (e) => {
              e.stopPropagation();
              let opened = false;
              const mark = () => {
                opened = true;
              };
              window.addEventListener("beforeprint", mark, { once: true });
              try {
                window.print();
              } catch (_) {
              }
              setTimeout(() => {
                window.removeEventListener("beforeprint", mark);
                if (!opened) {
                  const m = tr("print_unavailable", "Printing isn't available here. Open this page in Safari or Chrome to print it.");
                  showToast(m, 5e3);
                  say(m);
                }
              }, 1200);
            });
          }
          if (OPT.qr && GC.qr) {
            const qbtn = el("button", "btn ghost", tr("qr_button", "Show QR code"), btns);
            const dlg = document.createElement("dialog");
            dlg.className = "qrdlg";
            dlg.setAttribute("aria-label", tr("qr_label", "QR code for this gift card"));
            HOST.appendChild(dlg);
            const qbox = el("div", "qrbox", null, dlg);
            qbox.setAttribute("role", "img");
            qbox.setAttribute("aria-label", tr("qr_label", "QR code for this gift card"));
            el("p", "qrcap", tr("qr_caption", "Show this at the counter to use your gift card."), dlg);
            const qclose = el("button", "btn", tr("close", "Close"), dlg);
            qclose.addEventListener("click", (e) => {
              e.stopPropagation();
              dlg.close();
            });
            dlg.addEventListener("click", (e) => {
              e.stopPropagation();
              if (e.target === dlg) dlg.close();
            });
            let made = false;
            const make = (n) => {
              if (made) return;
              if (window.QRCode) {
                made = true;
                new window.QRCode(qbox, { text: String(GC.qr), width: 200, height: 200, colorDark: "#000000", colorLight: "#FFFFFF" });
              } else if (n < 50) setTimeout(() => make(n + 1), 100);
            };
            qbtn.addEventListener("click", (e) => {
              e.stopPropagation();
              make(0);
              if (dlg.showModal) dlg.showModal();
              else dlg.setAttribute("open", "");
            });
          }
          if (OPT.wallet !== false && PASS && /^https:\/\//.test(PASS)) {
            const badge = str(GC.walletBadge);
            const wb = el("a", badge ? "wallet" : "btn ghost", badge ? null : tr("wallet", "Add to Apple Wallet"), btns);
            wb.href = PASS;
            if (badge) {
              const im = document.createElement("img");
              im.src = badge;
              im.alt = tr("wallet", "Add to Apple Wallet");
              im.width = 145;
              im.height = 45;
              wb.appendChild(im);
            }
          }
          if (FROM && OPT.thanks !== false) {
            const tb = el("button", "btn ghost", tr("thanks", "Say thanks"), btns);
            tb.addEventListener("click", (e) => {
              e.stopPropagation();
              const text = tr("thanks_message", "Thank you so much for the FRANKY'S gift card, [from]! I love it.", { from: FROM });
              if (navigator.share) navigator.share({ text }).catch(() => {
              });
              else copyText(text).then(() => showToast(tr("thanks_copied", "Thank-you message copied")), () => {
              });
            });
          }
          const small = el("div", "small", null, rev);
          small.appendChild(document.createTextNode(tr("tap_hint", "Tap the card to flip it") + " \xB7 "));
          const replay = el("a", null, tr("replay", "Replay the opening"), small);
          replay.addEventListener("click", (e) => {
            e.preventDefault();
            try {
              localStorage.removeItem(KEY);
            } catch (_) {
            }
            location.reload();
          });
          const EW = 6.4, EH = 4.4, FH = 2.6, S = 200, tw = EW * S, th = EH * S;
          const bc = E.canvas(tw, th), b = bc.getContext("2d"), fc = E.canvas(tw, th), f = fc.getContext("2d");
          const oc = E.canvas(1280, 520), o = oc.getContext("2d"), lc = E.canvas(1280, 520), l = lc.getContext("2d");
          function paper(g, w, h, img, shade) {
            g.fillStyle = img ? g.createPattern(img, "repeat") : "#EBE9D1";
            g.fillRect(0, 0, w, h);
            if (shade < 1) {
              g.fillStyle = `rgba(80,61,53,${1 - shade})`;
              g.fillRect(0, 0, w, h);
            }
          }
          function flapPath(g, inset) {
            g.beginPath();
            g.moveTo(inset, inset * 0.4);
            g.lineTo(1280 - inset, inset * 0.4);
            g.lineTo(640 + 60 - inset * 0.3, 520 - inset);
            g.lineTo(640 - 60 + inset * 0.3, 520 - inset);
            g.closePath();
          }
          let LOGO_IMG = null;
          function tinted(img, col) {
            const c = E.canvas(img.width, img.height), g = c.getContext("2d");
            g.drawImage(img, 0, 0);
            g.globalCompositeOperation = "source-in";
            g.fillStyle = col;
            g.fillRect(0, 0, c.width, c.height);
            return c;
          }
          function drawEnvelope(P) {
            paper(b, tw, th, P, 1);
            const gb = b.createLinearGradient(0, 0, 0, th);
            gb.addColorStop(0, "rgba(80,61,53,0.60)");
            gb.addColorStop(0.6, "rgba(80,61,53,0.45)");
            gb.addColorStop(1, "rgba(80,61,53,0.35)");
            b.fillStyle = gb;
            b.fillRect(0, 0, tw, th);
            f.clearRect(0, 0, tw, th);
            f.save();
            f.beginPath();
            f.moveTo(0, 0);
            f.lineTo(tw / 2, th * 0.42);
            f.lineTo(tw, 0);
            f.lineTo(tw, th);
            f.lineTo(0, th);
            f.closePath();
            f.clip();
            paper(f, tw, th, P, 1);
            const mid = [tw / 2, th * 0.53];
            for (const [x, y] of [[0, th], [tw, th]]) {
              f.strokeStyle = "rgba(80,61,53,0.16)";
              f.lineWidth = 5;
              f.beginPath();
              f.moveTo(x, y);
              f.lineTo(...mid);
              f.stroke();
              f.strokeStyle = "rgba(255,255,255,0.35)";
              f.lineWidth = 3;
              f.beginPath();
              f.moveTo(x + (x ? -6 : 6), y);
              f.lineTo(mid[0], mid[1] + 6);
              f.stroke();
            }
            const sg2 = f.createLinearGradient(0, th * 0.53, 0, th);
            sg2.addColorStop(0, "rgba(25,6,8,0.10)");
            sg2.addColorStop(1, "rgba(25,6,8,0)");
            f.restore();
            f.strokeStyle = "rgba(255,255,255,0.7)";
            f.lineWidth = 4;
            f.beginPath();
            f.moveTo(0, 2);
            f.lineTo(tw / 2, th * 0.42);
            f.lineTo(tw, 2);
            f.stroke();
            f.textAlign = "center";
            f.textBaseline = "middle";
            {
              f.fillStyle = "#503D35";
              let fs2 = 96;
              const lbl = TO ? tr("envelope", "For [name]", { name: TO }) : tr("envelope_anon", "For you");
              f.font = fontH(fs2);
              while (f.measureText(lbl).width > tw * 0.7 && fs2 > 40) {
                fs2 -= 6;
                f.font = fontH(fs2);
              }
              f.fillText(lbl, tw / 2, th * 0.735);
            }
            if (LOGO_IMG) {
              const lh = 120, lw = lh * 716.15 / 254.65;
              f.drawImage(LOGO_IMG, tw / 2 - lw / 2, th * 0.85, lw, lh);
            }
            o.clearRect(0, 0, 1280, 520);
            o.save();
            flapPath(o, 0);
            o.clip();
            paper(o, 1280, 520, P, 1);
            o.restore();
            o.save();
            flapPath(o, 0);
            o.strokeStyle = "rgba(255,255,255,0.7)";
            o.lineWidth = 5;
            o.stroke();
            o.restore();
            l.clearRect(0, 0, 1280, 520);
            l.save();
            flapPath(l, 0);
            l.clip();
            paper(l, 1280, 520, P, 1);
            const gl = l.createLinearGradient(0, 0, 0, 520);
            gl.addColorStop(0, "rgba(80,61,53,0.48)");
            gl.addColorStop(0.4, "rgba(80,61,53,0.30)");
            gl.addColorStop(1, "rgba(80,61,53,0.18)");
            l.fillStyle = gl;
            l.fillRect(0, 0, 1280, 520);
            l.restore();
            l.save();
            flapPath(l, 0);
            l.strokeStyle = "rgba(255,255,255,0.45)";
            l.lineWidth = 5;
            l.stroke();
            l.restore();
            for (const t of [back.texture, front.texture, otex, ltex]) t.needsUpdate = true;
          }
          const env = new THREE.Group();
          E.scene.add(env);
          const back = E.flat(bc, EW, EH, { rough: 0.95 });
          E.scene.remove(back);
          env.add(back);
          back.position.set(0, 6e-3, 0);
          const lip = new THREE.Mesh(new THREE.PlaneGeometry(EW, 0.28), new THREE.MeshStandardMaterial({ color: "#B9B39C", roughness: 0.95 }));
          lip.position.set(0, 0.14, -EH / 2);
          lip.receiveShadow = true;
          env.add(lip);
          const front = E.flat(fc, EW, EH, { rough: 0.95 });
          E.scene.remove(front);
          env.add(front);
          front.position.y = 0.2;
          const fs = new THREE.Shape();
          fs.moveTo(-EW / 2, 0);
          fs.lineTo(EW / 2, 0);
          fs.lineTo(0.15, FH);
          fs.lineTo(-0.15, FH);
          fs.closePath();
          function flapGeo(inside) {
            const g = new THREE.ShapeGeometry(fs);
            const p = g.attributes.position, uv = g.attributes.uv;
            for (let i = 0; i < p.count; i++) uv.setXY(i, inside ? (p.getX(i) + EW / 2) / EW : (EW / 2 - p.getX(i)) / EW, 1 - p.getY(i) / FH);
            if (!inside) g.rotateY(Math.PI);
            g.translate(0, 0, inside ? 2e-3 : -2e-3);
            g.rotateX(-Math.PI / 2);
            return g;
          }
          const ltex = new THREE.CanvasTexture(lc), otex = new THREE.CanvasTexture(oc);
          for (const t of [ltex, otex]) {
            t.encoding = THREE.sRGBEncoding;
            t.anisotropy = E.aniso;
          }
          const mIn = new THREE.MeshStandardMaterial({ map: ltex, roughness: 0.95, transparent: true, alphaTest: 0.5 }), mOut = new THREE.MeshStandardMaterial({ map: otex, roughness: 0.95, transparent: true, alphaTest: 0.5 });
          const hinge = new THREE.Group();
          hinge.position.set(0, 0.27, -EH / 2);
          env.add(hinge);
          for (const [g, m, c, r] of [[flapGeo(true), mIn, false, true], [flapGeo(false), mOut, true, false]]) {
            const me = new THREE.Mesh(g, m);
            me.castShadow = c;
            me.receiveShadow = r;
            hinge.add(me);
          }
          env.position.set(0, 0, 0.9);
          env.rotation.y = E.deg(-3);
          let PAPER_IMG = null;
          drawEnvelope(null);
          Promise.all([E.img(PAPER), E.img(LOGO2), document.fonts.load(fontH(96))]).then(([p, lg]) => {
            PAPER_IMG = p;
            LOGO_IMG = lg;
            drawEnvelope(p);
          });
          const card = E.card();
          const backMesh = card.children[2];
          Promise.all([E.img(TEXDATA[E.colour].f), E.img(TEXDATA[E.colour].b)]).then(([fi, bi]) => {
            if (CODE) {
              const c = E.canvas(bi.width, bi.height), g = c.getContext("2d");
              g.drawImage(bi, 0, 0);
              const sx = bi.width / 1600;
              const INK = E.colour === "_linen" ? "#503D35" : "#0F2D29", SOFT = "rgba(15,45,41,.68)";
              g.textBaseline = "alphabetic";
              g.fillStyle = SOFT;
              g.font = fontT(26 * sx);
              g.fillText(tr("card_number", "Card number"), 160 * sx, 668 * sx);
              g.fillStyle = INK;
              g.font = fontH(46 * sx);
              g.fillText(CODE_SHOW.toUpperCase(), 160 * sx, 732 * sx);
              if (OPT.cardBalance !== false && (BAL || AMTSTR)) {
                g.fillStyle = SOFT;
                g.font = fontT(26 * sx);
                g.fillText(tr("card_balance", "Balance"), 160 * sx, 818 * sx);
                g.fillStyle = INK;
                g.font = fontH(40 * sx);
                g.fillText(String(BAL || AMTSTR), 160 * sx, 866 * sx);
              }
              g.fillStyle = SOFT;
              g.font = fontT(26 * sx);
              g.fillText(tr("card_valid", "Valid until"), 1040 * sx, 668 * sx);
              g.fillStyle = INK;
              g.font = fontH(34 * sx);
              g.fillText(EXP || tr("no_expiry", "No expiry date"), 1040 * sx, 722 * sx);
              const t = new THREE.CanvasTexture(c);
              t.encoding = THREE.sRGBEncoding;
              t.anisotropy = E.aniso;
              if (E.renderer.initTexture) E.renderer.initTexture(t);
              backMesh.material = backMesh.material.clone();
              backMesh.material.map = t;
            }
          });
          const CONF = [];
          const cols = ["#ACD0CF", "#A7B0A5", "#FFFAF4", "#503D35", "#AC363B", "#ACD0CF", "#FFFAF4", "#A7B0A5"];
          const cg = new THREE.PlaneGeometry(0.2, 0.12), rnd = E.seed(5), CMAT = cols.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, side: THREE.DoubleSide }));
          for (let i = 0; i < 150; i++) {
            const m = new THREE.Mesh(cg, CMAT[i % cols.length]);
            m.visible = false;
            m.castShadow = true;
            E.scene.add(m);
            CONF.push({ m, p: new THREE.Vector3(), v: new THREE.Vector3(), ax: new THREE.Vector3(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)).normalize(), spin: rnd(4, 11), ang: rnd(0, 6), landed: false, delay: rnd(0, 0.5) });
          }
          function burst() {
            for (const c of CONF) {
              c.p.set(rnd(-1.2, 1.2), rnd(5, 6.5), rnd(-0.6, 1.4));
              c.v.set(rnd(-4.5, 4.5), rnd(2, 6), rnd(-3, 3.5));
              c.landed = false;
              c.m.visible = false;
              c.t = -c.delay;
            }
          }
          const sealC = E.canvas(512, 512), sg = sealC.getContext("2d");
          function wave(R) {
            sg.beginPath();
            for (let i = 0; i <= 360; i++) {
              const a = i / 360 * Math.PI * 2, r = R * (1 + 0.059 * Math.cos(10 * a - 0.037));
              if (i) sg.lineTo(256 + Math.cos(a) * r, 256 + Math.sin(a) * r);
              else sg.moveTo(256 + Math.cos(a) * r, 256 + Math.sin(a) * r);
            }
            sg.closePath();
          }
          function drawSeal(logo) {
            sg.clearRect(0, 0, 512, 512);
            wave(228);
            const gr = sg.createRadialGradient(200, 190, 20, 256, 256, 250);
            gr.addColorStop(0, "#6E544A");
            gr.addColorStop(0.7, "#503D35");
            gr.addColorStop(1, "#3B2C26");
            sg.fillStyle = gr;
            sg.fill();
            sg.lineWidth = 10;
            sg.strokeStyle = "rgba(30,20,16,0.35)";
            wave(182);
            sg.stroke();
            sg.save();
            sg.translate(-3, -6);
            sg.strokeStyle = "rgba(255,240,225,0.18)";
            sg.lineWidth = 4;
            wave(186);
            sg.stroke();
            sg.restore();
            if (logo) {
              const t = tinted(logo, "#EBE9D1"), w = 330, h = w * 254.65 / 716.15;
              sg.globalAlpha = 0.9;
              sg.drawImage(t, 256 - w / 2, 256 - h / 2, w, h);
              sg.globalAlpha = 1;
            }
          }
          drawSeal(null);
          const sealT = new THREE.CanvasTexture(sealC);
          sealT.encoding = THREE.sRGBEncoding;
          const SR = 0.44;
          function sealHalf(top) {
            const g = new THREE.CircleGeometry(SR, 48, top ? 0 : Math.PI, Math.PI);
            const p = g.attributes.position, uv = g.attributes.uv;
            for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + SR) / (2 * SR), (p.getY(i) + SR) / (2 * SR));
            const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: sealT, roughness: 0.35, metalness: 0.05, transparent: true, alphaTest: 0.4 }));
            m.castShadow = true;
            m.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: sealT, alphaTest: 0.4 });
            return m;
          }
          const SEAL_Z = 0.16;
          const FLAP_MAX = 1 + Math.asin(0.2 / FH) / Math.PI;
          const sealTop = sealHalf(true), sealBot = sealHalf(false);
          const sealTopG = new THREE.Group();
          sealTopG.add(sealTop);
          sealTop.rotation.x = Math.PI / 2;
          hinge.add(sealTopG);
          sealTopG.position.set(0, -0.03, -(SEAL_Z + EH / 2));
          const sealBotG = new THREE.Group();
          sealBotG.add(sealBot);
          sealBot.rotation.x = -Math.PI / 2;
          sealBot.renderOrder = 11;
          env.add(sealBotG);
          sealBotG.position.set(0, 0.31, SEAL_Z);
          E.img(LOGO2).then((lg) => {
            drawSeal(lg);
            sealT.needsUpdate = true;
          });
          const shineC = E.canvas(512, 256), shg = shineC.getContext("2d");
          {
            const g = shg.createLinearGradient(0, 0, 512, 0);
            g.addColorStop(0, "rgba(255,255,255,0)");
            g.addColorStop(0.45, "rgba(255,255,255,0)");
            g.addColorStop(0.5, "rgba(255,255,255,0.55)");
            g.addColorStop(0.55, "rgba(255,255,255,0)");
            g.addColorStop(1, "rgba(255,255,255,0)");
            shg.fillStyle = g;
            shg.fillRect(0, 0, 512, 256);
          }
          const shineT = new THREE.CanvasTexture(shineC);
          shineT.wrapS = THREE.ClampToEdgeWrapping;
          const shg2 = new THREE.ShapeGeometry(E.rr(E.CW, E.CH, 0.33), 24);
          {
            const p = shg2.attributes.position, uv = shg2.attributes.uv;
            for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + E.CW / 2) / E.CW + 0.25 * (p.getY(i) + E.CH / 2) / E.CH, (p.getY(i) + E.CH / 2) / E.CH);
          }
          shg2.translate(0, 0, T / 2 + 0.02);
          shg2.rotateX(-Math.PI / 2);
          const shine = new THREE.Mesh(shg2, new THREE.MeshBasicMaterial({ map: shineT, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 }));
          card.add(shine);
          const KEY = "frankys-reveal-" + ((s) => {
            let h = 5381;
            for (let i = 0; i < s.length; i++) h = (h << 5) + h + s.charCodeAt(i) >>> 0;
            return h.toString(36);
          })(CODE + "|" + TO);
          let seen = false;
          try {
            seen = localStorage.getItem(KEY) === "1";
          } catch (_) {
          }
          const st = {
            phase: "sealed",
            antT: 0,
            crackT: -1,
            openT: -1,
            pull: 0,
            pullV: 0,
            freeT: -1,
            flipA: Math.PI,
            flipFrom: 0,
            flipTo: 0,
            flipT: 1,
            wob: 0,
            wobV: 0,
            heroOff: new THREE.Vector3(),
            heroV: new THREE.Vector3(),
            drag: null,
            shine: -1,
            revealT: -1
          };
          const HERO_POS = new THREE.Vector3(0, 3.2, 0.5), tilt = E.deg(90 - 62), qa = new THREE.Quaternion(), qb = new THREE.Quaternion(), qc = new THREE.Quaternion(), envQ = new THREE.Quaternion();
          const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), dom = E.renderer.domElement;
          dom.style.touchAction = "none";
          function aim(e) {
            const r = dom.getBoundingClientRect();
            ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
            ray.setFromCamera(ndc, E.camera);
          }
          const PULL_MAX = 3.75;
          function cardInPos(p, out) {
            out.set(0, 0, 0.15 - p).applyQuaternion(envQ).add(env.position);
            out.y = 0.045 + T / 2 + 0.5 * E.ease((p / PULL_MAX - 0.05) / 0.35);
            return out;
          }
          const ANTICIPATE = 0.9;
          function open() {
            if (st.phase !== "sealed") return;
            hint.classList.add("hide");
            if (reduce) {
              fadeToEnd();
              return;
            }
            st.phase = "anticipate";
            st.antT = now();
            buzz(8);
          }
          function fadeToEnd() {
            dom.style.transition = "opacity .35s ease";
            dom.style.opacity = "0";
            setTimeout(() => {
              jumpToEnd();
              announceEnd();
              requestAnimationFrame(() => {
                dom.style.opacity = "1";
              });
            }, 360);
          }
          function crack() {
            if (st.phase !== "anticipate") return;
            st.phase = "opening";
            say("The seal is broken and the envelope is open.");
            st.crackT = now();
            buzz([18, 30, 12]);
            setTimeout(() => {
              if (st.phase !== "opening") return;
              st.phase = "pull";
              setTimeout(free, 80);
            }, 620);
          }
          function free() {
            if (st.phase !== "pull") return;
            st.phase = "free";
            say("Your card is out.");
            st.freeT = now();
            st.pull0 = st.pull;
            buzz(25);
            hint.classList.add("hide");
          }
          function startFlip(to) {
            st.flipFrom = st.flipA;
            st.flipTo = to;
            st.flipT = 0;
          }
          function reveal() {
            st.phase = "revealed";
            st.revealT = now();
            try {
              localStorage.setItem(KEY, "1");
            } catch (_) {
            }
            announceEnd();
          }
          function announceEnd() {
            const bits = [h1.textContent, sub.textContent.replace(/\$0|[0-9.,]+(?= FRANKY)/, AMT ? AMTSTR.replace(/[^0-9.,$\u00a3\u20ac]/g, "") : "")];
            if (MSG) bits.push(tr("message_label", "Message:") + " " + MSG);
            if (facts.length) bits.push(facts.join(". "));
            if (CODE) bits.push(tr("code_label", "Gift card code") + ": " + CODE_SHOW.split("").join(" "));
            say(bits.map((x) => x.replace(/[.\s]+$/, "")).join(". ") + ".");
            st.wantFocus = true;
          }
          function now() {
            return performance.now() / 1e3;
          }
          function jumpToEnd() {
            setTimeout(() => {
              try {
                h1.focus({ preventScroll: true });
              } catch (_) {
              }
            }, 150);
            hint.classList.add("hide");
            st.phase = "revealed";
            st.flipA = 0;
            st.revealT = now() - 10;
            hinge.rotation.x = 0;
            sealBotG.visible = false;
            sealTopG.visible = false;
            env.visible = false;
            fromBox.classList.add("hide");
            rev.classList.remove("hide");
            hint.classList.add("hide");
            if (AMT) amtSpan.textContent = AMTSTR;
          }
          if (seen && !OPT.alwaysPlay) jumpToEnd();
          else setHint("\u25CF", tr("tap_open", "Tap the envelope to open it"), tr("open", "Open your gift"), open);
          skip.addEventListener("click", (e) => {
            e.preventDefault();
            jumpToEnd();
            announceEnd();
          });
          dom.addEventListener("contextmenu", (e) => e.preventDefault());
          dom.addEventListener("selectstart", (e) => e.preventDefault());
          dom.addEventListener("pointerdown", (e) => {
            aim(e);
            try {
              dom.setPointerCapture(e.pointerId);
            } catch (_) {
            }
            if (st.phase === "sealed") {
              if (ray.intersectObject(env, true).length) {
                st.wobV += 6;
                open();
              }
            } else if (st.phase === "revealed") {
              if (ray.intersectObject(card, true).length) {
                st.drag = { x: e.clientX, y: e.clientY, ox: st.heroOff.x, oy: st.heroOff.y, moved: false, t: now() };
              }
            }
          });
          window.addEventListener("pointermove", (e) => {
            if (st.drag) {
              const s = 10 / dom.clientHeight;
              st.drag.moved = st.drag.moved || Math.hypot(e.clientX - st.drag.x, e.clientY - st.drag.y) > 8;
              st.heroOff.set(st.drag.ox + (e.clientX - st.drag.x) * s, st.drag.oy - (e.clientY - st.drag.y) * s, 0);
            }
          });
          function up() {
            if (st.drag) {
              if (!st.drag.moved && now() - st.drag.t < 0.5) {
                startFlip(Math.round(st.flipA / Math.PI) * Math.PI + Math.PI);
                buzz(10);
              }
              st.drag = null;
            }
          }
          window.addEventListener("pointerup", up);
          window.addEventListener("pointercancel", up);
          window.addEventListener("keydown", (e) => {
            if (e.key !== "Enter" && e.key !== " ") return;
            if (!e.target || !HOST.contains(e.target) || e.target === HOST) return;
            if (e.target.closest && e.target.closest("button,a,input")) return;
            e.preventDefault();
            if (st.phase === "sealed") open();
            else if (st.phase === "revealed") startFlip(Math.round(st.flipA / Math.PI) * Math.PI + Math.PI);
          });
          const cardIn = new THREE.Vector3();
          let last = now(), lastTick = 0;
          const right = new THREE.Vector3(), upv = new THREE.Vector3(), cpt = new THREE.Vector3();
          const CORNERS = [];
          for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) CORNERS.push([x * E.CW / 2, y * T, z * E.CH / 2]);
          function cardLowest() {
            let m = 1e9;
            for (const c of CORNERS) {
              cpt.set(c[0], c[1], c[2]).applyQuaternion(card.quaternion);
              if (cpt.y < m) m = cpt.y;
            }
            return card.position.y + m;
          }
          function step() {
            const t = now(), dt = Math.min(0.033, t - last);
            last = t;
            envQ.setFromAxisAngle(Y, E.deg(-3));
            st.wobV += (-90 * st.wob - 9 * st.wobV) * dt;
            st.wob += st.wobV * dt;
            let tremble = 0;
            if (st.phase === "sealed") {
              hinge.rotation.x = Math.PI;
              sealBot.scale.setScalar(1);
              sealTop.scale.setScalar(1);
            }
            if (st.phase === "anticipate") {
              const a = Math.min(1, (t - st.antT) / ANTICIPATE);
              tremble = E.ease(a);
              if (t - lastTick > 0.11 - 0.07 * a) {
                lastTick = t;
                buzz(5);
              }
              hinge.rotation.x = Math.PI;
              const sq = 1 - 0.07 * tremble;
              sealBot.scale.setScalar(sq);
              sealTop.scale.setScalar(sq);
              if (a >= 1) crack();
            }
            env.rotation.set(E.deg(st.wob * 1.2 + (tremble ? Math.sin(t * 26) * 0.55 * tremble : 0)), E.deg(-3), E.deg(st.wob * 0.8 + (tremble ? Math.cos(t * 22) * 0.45 * tremble : 0)));
            if (st.crackT > 0) {
              const u = t - st.crackT;
              const o2 = E.backOut(Math.max(0, (u - 0.08) / 0.55), 1.6);
              hinge.rotation.x = Math.PI * (1 - Math.min(FLAP_MAX, o2));
              const sp = Math.min(1, u / 0.15);
              sealBotG.rotation.z = E.deg(-4 * sp);
              sealBotG.position.z = SEAL_Z + 0.04 * sp;
              sealTop.rotation.z = E.deg(5 * sp);
            }
            if (st.phase === "pull") {
              st.pullV += (-60 * st.pull - 10 * st.pullV) * dt;
              st.pull = Math.max(0, st.pull + st.pullV * dt);
            }
            let inside = st.phase === "sealed" || st.phase === "anticipate" || st.phase === "opening" || st.phase === "pull";
            if (inside) {
              cardInPos(st.pull, cardIn);
              card.position.copy(cardIn);
              qc.setFromAxisAngle(Z, Math.PI);
              card.quaternion.copy(envQ).multiply(qc);
            }
            if (st.phase === "free") {
              const u = t - st.freeT, SL = 0.62, LIFT = 0.46;
              const p = Math.min(1, u / SL);
              st.pull = st.pull0 + (PULL_MAX - st.pull0) * E.ease(p);
              cardInPos(st.pull, cardIn);
              if (u < LIFT) {
                card.position.copy(cardIn);
                inside = true;
              } else {
                const l2 = E.ease((u - LIFT) / 0.75);
                card.position.lerpVectors(cardIn, HERO_POS, l2);
                card.position.y += Math.sin(Math.PI * l2) * 1;
                qa.setFromAxisAngle(X, tilt * l2);
                qb.setFromAxisAngle(Y, E.deg(-3) * (1 - l2));
                card.quaternion.copy(qa).multiply(qb);
              }
              if (u > LIFT + 0.35 && st.flipT >= 1 && st.flipA === Math.PI) {
                startFlip(0);
                st.flipStart = t;
              }
              if (st.flipStart && t - st.flipStart > 0.35 && st.shine < 0) {
                st.shine = t;
                buzz([20, 40, 20]);
                if (!reduce) burst();
              }
              if (st.flipStart && t - st.flipStart > 0.75) reveal();
            }
            if (st.phase === "revealed") {
              if (!st.drag) {
                st.heroV.addScaledVector(st.heroOff, -50 * dt);
                st.heroV.multiplyScalar(Math.exp(-7 * dt));
                st.heroOff.addScaledVector(st.heroV, dt);
              }
              right.set(1, 0, 0);
              upv.set(0, Math.cos(E.deg(28)), -Math.sin(E.deg(28)));
              card.position.copy(HERO_POS).addScaledVector(right, st.heroOff.x).addScaledVector(upv, st.heroOff.y);
              card.position.y += Math.sin(t * 1.3) * 0.08;
              qa.setFromAxisAngle(X, tilt);
              qb.setFromAxisAngle(Y, Math.sin(t * 0.9) * E.deg(3) + st.heroOff.x * 0.08);
              card.quaternion.copy(qa).multiply(qb);
              const u = t - st.revealT;
              if (u < 10) {
                if ((FROM || MSG) && u < 2.6) {
                  fromBox.classList.remove("hide");
                  rev.classList.add("hide");
                } else {
                  fromBox.classList.add("hide");
                  rev.classList.remove("hide");
                  if (st.wantFocus && getComputedStyle(rev).visibility === "visible") {
                    st.wantFocus = false;
                    try {
                      h1.focus({ preventScroll: true });
                    } catch (_) {
                    }
                  }
                  if (AMT) {
                    const k = Math.min(1, Math.max(0, (u - (FROM || MSG ? 2.9 : 0.3)) / 0.9)), v = Math.round(parseFloat(AMT) * E.easeOut(k));
                    const s = k >= 1 ? AMTSTR : fmtAmt(v);
                    if (amtSpan.textContent !== s) {
                      amtSpan.textContent = s;
                    }
                  }
                }
              }
            }
            if (st.flipT < 1) {
              st.flipT = Math.min(1, st.flipT + dt / 0.7);
              st.flipA = st.flipFrom + (st.flipTo - st.flipFrom) * E.backOut(st.flipT, 1.2);
            }
            if (!inside && st.phase !== "sealed") {
              qc.setFromAxisAngle(Z, st.flipA);
              card.quaternion.multiply(qc);
            }
            if (!inside && st.phase !== "sealed") {
              const lo = cardLowest();
              if (lo < 0.06) card.position.y += 0.06 - lo;
            }
            if (st.shine > 0) {
              const u = (t - st.shine) / 0.9;
              shine.material.opacity = u < 1 ? 1 : 0;
              shineT.offset.x = 0.9 - 1.9 * Math.min(1, u);
            }
            const shut = st.phase === "sealed" || st.phase === "anticipate";
            const over = inside && !shut && st.phase !== "opening";
            if (front.material.depthTest !== !over) {
              front.material.depthTest = !over;
              front.children[0].renderOrder = over ? 10 : 0;
              sealBot.material.depthTest = !over;
            }
            E.shadows(card, !inside || shut);
            const away = st.freeT < 0 ? 0 : E.ease((t - st.freeT - 0.8) / 0.6);
            env.position.set(0, -0.3 * away, 0.9 - 2.2 * away);
            if (away > 0 && env.visible) {
              if (!st.envFading) {
                st.envFading = true;
                E.shadows(env, false);
                env.traverse((o2) => {
                  if (o2.material) {
                    for (const m of Array.isArray(o2.material) ? o2.material : [o2.material]) {
                      m.transparent = true;
                      m.depthWrite = false;
                    }
                  }
                });
              }
              env.traverse((o2) => {
                if (o2.material) {
                  for (const m of Array.isArray(o2.material) ? o2.material : [o2.material]) m.opacity = 1 - away;
                }
              });
              if (away >= 1) env.visible = false;
            }
            for (const c of CONF) {
              if (c.t === void 0) continue;
              c.t += dt;
              if (c.t < 0) continue;
              c.m.visible = true;
              if (!c.landed) {
                c.v.y -= 7 * dt;
                c.v.multiplyScalar(Math.exp(-1.6 * dt));
                c.v.y = Math.max(c.v.y, -2.4);
                c.p.addScaledVector(c.v, dt);
                c.ang += c.spin * dt;
                if (c.p.y <= 0.01) {
                  c.p.y = 8e-3;
                  c.landed = true;
                  c.m.quaternion.setFromAxisAngle(Y, c.ang);
                  c.m.rotateX(-Math.PI / 2);
                } else c.m.quaternion.setFromAxisAngle(c.ax, c.ang);
                c.m.position.copy(c.p);
              }
            }
            if (onScreen && !WRAP2.classList.contains("is-failed")) E.renderer.render(E.scene, E.camera);
            requestAnimationFrame(step);
          }
          (function warm() {
            const hidden = [];
            E.scene.traverse((o2) => {
              if (!o2.visible) {
                hidden.push(o2);
                o2.visible = true;
              }
              if (o2.material) {
                const ms = Array.isArray(o2.material) ? o2.material : [o2.material];
                for (const m of ms) if (m.map && E.renderer.initTexture) E.renderer.initTexture(m.map);
              }
            });
            try {
              E.renderer.compile(E.scene, E.camera);
            } catch (_) {
            }
            const cast = [];
            E.scene.traverse((o2) => {
              if (o2.isMesh && !o2.castShadow) {
                cast.push(o2);
                o2.castShadow = true;
              }
            });
            try {
              const R = E.renderer;
              R.setScissorTest(true);
              R.setScissor(0, 0, 1, 1);
              R.render(E.scene, E.camera);
              R.setScissorTest(false);
            } catch (_) {
              try {
                E.renderer.setScissorTest(false);
              } catch (__) {
              }
            }
            for (const o2 of cast) o2.castShadow = false;
            for (const o2 of hidden) o2.visible = false;
          })();
          let onScreen = true;
          if ("IntersectionObserver" in window) {
            new IntersectionObserver((es) => {
              onScreen = es[0].isIntersecting;
            }).observe(HOST);
          }
          requestAnimationFrame(step);
        })();
      })();
    } catch (err) {
      if (window.frankysGiftFallback) window.frankysGiftFallback(err);
    }
  })();
})();
