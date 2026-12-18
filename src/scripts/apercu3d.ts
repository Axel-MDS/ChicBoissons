import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export type Contenant = "canette-25cl" | "bouteille-1l" | "bouteille-1-5l" | "bib-10l";
export type ModeVisuel = "logo" | "habillage";

const VERT_BULLE = "#88dc09";
const NOIR = "#0a0a0a";
const VERT_PALE = "#eaf6d4";

const L = 1024;
const H = 512;

export function creerApercu(conteneur: HTMLElement) {
  const rendu = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  rendu.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  rendu.outputColorSpace = THREE.SRGBColorSpace;
  rendu.toneMapping = THREE.ACESFilmicToneMapping;
  conteneur.appendChild(rendu.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(rendu);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.set(0, 0.35, 7.2);
  camera.lookAt(0, 0, 0);

  const lumiere = new THREE.DirectionalLight("#ffffff", 1.2);
  lumiere.position.set(3, 4, 5);
  scene.add(lumiere, new THREE.AmbientLight("#ffffff", 0.4));

  const toile = document.createElement("canvas");
  toile.width = L;
  toile.height = H;
  const ctx = toile.getContext("2d")!;
  const texture = new THREE.CanvasTexture(toile);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = rendu.capabilities.getMaxAnisotropy();

  const textureFace = texture.clone();
  textureFace.repeat.set(0.5, 1);
  textureFace.offset.set(0.25, 0);

  let image: HTMLImageElement | null = null;
  let urlPrecedente: string | null = null;
  let mode: ModeVisuel = "logo";
  let couleurFond = "#ffffff";

  function dessinerEtiquette() {
    ctx.clearRect(0, 0, L, H);
    ctx.fillStyle = couleurFond;
    ctx.fillRect(0, 0, L, H);

    if (!image) {
      ctx.fillStyle = VERT_PALE;
      ctx.fillRect(0, 0, L, H);
      ctx.fillStyle = VERT_BULLE;
      ctx.fillRect(0, H * 0.78, L, H * 0.22);
      ctx.fillStyle = NOIR;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `700 64px "Outfit Variable", Outfit, sans-serif`;
      ctx.font = `800 110px "Outfit Variable", Outfit, sans-serif`;
      ctx.fillText("Votre", L / 2, H * 0.3);
      ctx.fillText("logo", L / 2, H * 0.55);
      ctx.font = `600 30px "Inter Variable", Inter, sans-serif`;
      ctx.fillText("Chic Boissons", L / 2, H * 0.89);
    } else {
      const lI = image.naturalWidth || 512;
      const hI = image.naturalHeight || 512;
      if (mode === "habillage") {
        const e = Math.max(L / lI, H / hI);
        ctx.drawImage(image, (L - lI * e) / 2, (H - hI * e) / 2, lI * e, hI * e);
      } else {
        const zoneL = L * 0.4;
        const zoneH = H * 0.7;
        const e = Math.min(zoneL / lI, zoneH / hI);
        ctx.drawImage(image, (L - lI * e) / 2, (H - hI * e) / 2, lI * e, hI * e);
      }
    }
    texture.needsUpdate = true;
    textureFace.needsUpdate = true;
  }

  const metal = new THREE.MeshStandardMaterial({ color: "#d9dcd6", metalness: 1, roughness: 0.28 });
  const etiquette = new THREE.MeshStandardMaterial({ map: texture, metalness: 0.35, roughness: 0.35 });
  const etiquetteBouteille = new THREE.MeshStandardMaterial({ map: texture, metalness: 0, roughness: 0.45 });
  const plastique = new THREE.MeshPhysicalMaterial({
    color: "#e8f3ff",
    metalness: 0,
    roughness: 0.08,
    transparent: true,
    opacity: 0.35,
    clearcoat: 1,
    side: THREE.DoubleSide,
  });
  const bouchon = new THREE.MeshStandardMaterial({ color: VERT_BULLE, roughness: 0.5 });
  const carton = new THREE.MeshStandardMaterial({ color: "#e7e1d3", roughness: 0.9 });
  const faceBib = new THREE.MeshStandardMaterial({ map: textureFace, roughness: 0.85 });

  const tour = (profil: [number, number][], materiau: THREE.Material) =>
    new THREE.Mesh(new THREE.LatheGeometry(profil.map(([r, y]) => new THREE.Vector2(r, y)), 96), materiau);

  const bande = (rayon: number, hauteur: number, y: number, materiau: THREE.Material) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rayon, rayon, hauteur, 96, 1, true, Math.PI), materiau);
    m.position.y = y;
    return m;
  };

  function fabriquer(contenant: Contenant): THREE.Group {
    const g = new THREE.Group();

    if (contenant === "canette-25cl") {
      const r = 0.56;
      const h = 2.5;
      g.add(bande(r, h * 0.84, 0, etiquette));
      g.add(tour([[0, h / 2 + 0.06], [r * 0.82, h / 2 + 0.06], [r * 0.86, h / 2 + 0.1], [r * 0.9, h / 2 + 0.05], [r, h * 0.42]], metal));
      g.add(tour([[r, -h * 0.42], [r * 0.9, -h / 2], [r * 0.7, -h / 2 - 0.02], [0, -h / 2 + 0.06]], metal));
      g.position.y = h / 2 + 0.02;
    } else if (contenant === "bouteille-1l" || contenant === "bouteille-1-5l") {
      const grand = contenant === "bouteille-1-5l";
      const r = grand ? 0.62 : 0.55;
      const h = grand ? 3.3 : 2.85;
      const bas = -h / 2;
      g.add(
        tour(
          [
            [0, bas],
            [r * 0.8, bas],
            [r, bas + 0.15],
            [r, bas + h * 0.62],
            [r * 0.95, bas + h * 0.7],
            [r * 0.45, bas + h * 0.88],
            [0.2, bas + h * 0.94],
            [0.2, bas + h],
          ],
          plastique,
        ),
      );
      g.add(bande(r + 0.005, h * 0.3, bas + h * 0.4, etiquetteBouteille));
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.22, 32), bouchon);
      b.position.y = bas + h + 0.1;
      g.add(b);
      g.position.y = h / 2;
    } else {
      const l = 1.7;
      const h = 1.9;
      const p = 1.3;
      const materiaux = [carton, carton, carton, carton, faceBib, carton];
      g.add(new THREE.Mesh(new THREE.BoxGeometry(l, h, p), materiaux));
      const robinet = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.18, 24), bouchon);
      robinet.rotation.x = Math.PI / 2;
      robinet.position.set(0, -h * 0.36, p / 2 + 0.09);
      g.add(robinet);
      g.position.y = h / 2;
    }
    return g;
  }

  const inclinaison = new THREE.Group();
  inclinaison.rotation.z = -0.22;
  inclinaison.rotation.x = 0.12;
  scene.add(inclinaison);
  const pivot = new THREE.Group();
  inclinaison.add(pivot);
  let objet: THREE.Group | null = null;

  function choisirContenant(contenant: Contenant) {
    if (objet) pivot.remove(objet);
    objet = fabriquer(contenant);
    pivot.add(objet);
    const boite = new THREE.Box3().setFromObject(objet);
    const hauteur = boite.max.y - boite.min.y;
    pivot.position.y = -hauteur / 2;
    camera.position.z = 1.2 + hauteur * 1.9;
  }

  const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const vitesseBase = mouvementReduit ? 0 : 0.45;
  let elan = 0;

  let derniereY = window.scrollY;
  const surScroll = () => {
    const d = window.scrollY - derniereY;
    derniereY = window.scrollY;
    if (!mouvementReduit) elan = Math.max(-8, Math.min(8, elan + d * 0.02));
  };
  window.addEventListener("scroll", surScroll, { passive: true });

  const redimensionner = () => {
    const { width, height } = conteneur.getBoundingClientRect();
    if (!width || !height) return;
    rendu.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(redimensionner).observe(conteneur);
  redimensionner();

  let visible = true;
  new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(conteneur);

  const horloge = new THREE.Clock();
  rendu.setAnimationLoop(() => {
    const dt = Math.min(horloge.getDelta(), 0.05);
    if (!visible) return;
    pivot.rotation.y += (vitesseBase + elan) * dt;
    elan *= Math.pow(0.12, dt);
    rendu.render(scene, camera);
  });

  dessinerEtiquette();
  document.fonts?.ready.then(dessinerEtiquette);
  choisirContenant("canette-25cl");

  return {
    choisirContenant,
    async chargerVisuel(fichier: File | null) {
      if (!fichier) {
        image = null;
        dessinerEtiquette();
        return;
      }
      const url = URL.createObjectURL(fichier);
      const img = new Image();
      img.src = url;
      await img.decode();
      if (urlPrecedente) URL.revokeObjectURL(urlPrecedente);
      urlPrecedente = url;
      image = img;
      dessinerEtiquette();
    },
    choisirMode(m: ModeVisuel) {
      mode = m;
      dessinerEtiquette();
    },
    choisirFond(couleur: string) {
      couleurFond = couleur;
      dessinerEtiquette();
    },
  };
}
