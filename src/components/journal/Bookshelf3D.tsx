import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { BOOK_COLLECTION, type BookItem } from '../../data/journalData';
import { journalAudio } from '../../audio/journalAudio';
import { useLanguage } from '../../i18n/LanguageContext';
import { AZ_BOOKS } from '../../i18n/azData';
import { BookReflectionsSlip } from './BookReflectionsSlip';
import { useUniverse } from './universe/UniverseContext';

const isSoftwareGl = (() => {
  if (typeof document === 'undefined') return false;
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
})();

function createWoodGrainTexture(baseHex: string, streakHex: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = streakHex;
    for (let i = 0; i < 65; i++) {
      ctx.globalAlpha = 0.08 + (i % 5) * 0.03;
      ctx.lineWidth = 1 + (i % 3);
      const y = (i / 65) * 512;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(170, y + Math.sin(i) * 8, 340, y - Math.cos(i) * 8, 512, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createPagesTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#fbf1e2';
    ctx.fillRect(0, 0, 256, 512);
    for (let x = 0; x < 256; x += 3) {
      ctx.fillStyle = x % 6 === 0 ? 'rgba(130, 95, 65, 0.14)' : 'rgba(255, 255, 255, 0.35)';
      ctx.fillRect(x, 0, 1, 512);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSpineTexture(book: BookItem): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = book.spineColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Woven cloth grain
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let y = 0; y < canvas.height; y += 5) {
      ctx.fillRect(0, y, canvas.width, 1);
    }
    // Soft side shading for spine curvature
    const shade = ctx.createLinearGradient(0, 0, canvas.width, 0);
    shade.addColorStop(0, 'rgba(0,0,0,0.22)');
    shade.addColorStop(0.25, 'rgba(255,255,255,0.08)');
    shade.addColorStop(0.75, 'rgba(255,255,255,0.03)');
    shade.addColorStop(1, 'rgba(0,0,0,0.25)');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Gilded gold spine bands
    ctx.fillStyle = '#e7c384';
    ctx.fillRect(14, 68, canvas.width - 28, 12);
    ctx.fillRect(14, 92, canvas.width - 28, 4);
    ctx.fillRect(14, canvas.height - 98, canvas.width - 28, 12);
    ctx.fillRect(14, canvas.height - 114, canvas.width - 28, 4);

    // Vertical spine typography
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = book.accentColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 46px Georgia, serif';
    ctx.fillText(book.title, 0, -16, 720);
    ctx.font = 'italic 28px Georgia, serif';
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.fillText(book.author, 0, 34, 720);
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCoverSlotTexture(book: BookItem): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Rich cloth binding base without inventing counterfeit cover art
    ctx.fillStyle = book.spineColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const vignette = ctx.createRadialGradient(256, 360, 60, 256, 360, 440);
    vignette.addColorStop(0, 'rgba(255,255,255,0.08)');
    vignette.addColorStop(1, 'rgba(0,0,0,0.28)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Debossed archival border
    ctx.strokeStyle = '#ecd09b';
    ctx.lineWidth = 5;
    ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(46, 46, canvas.width - 92, canvas.height - 92);

    // Cream paper bookplate in center clearly marked as Cover Image Slot
    ctx.fillStyle = '#fdf6eb';
    ctx.fillRect(72, 160, canvas.width - 144, 410);
    ctx.strokeStyle = '#c5955c';
    ctx.lineWidth = 3;
    ctx.strokeRect(80, 168, canvas.width - 160, 394);

    ctx.fillStyle = '#8b2f55';
    ctx.textAlign = 'center';
    ctx.font = '600 18px sans-serif';
    ctx.fillText(book.author.toUpperCase(), canvas.width / 2, 232, 320);

    ctx.fillStyle = '#28141e';
    ctx.font = 'bold 40px Georgia, serif';
    const words = book.title.split(' ');
    let line = '';
    let y = 310;
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > 320) {
        ctx.fillText(line, canvas.width / 2, y);
        line = w;
        y += 50;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, canvas.width / 2, y);

    ctx.fillStyle = '#7b5263';
    ctx.font = 'italic 18px Georgia, serif';
    ctx.fillText('Personal Library Edition', canvas.width / 2, 496);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export const Bookshelf3D: React.FC = () => {
  const { isAz } = useLanguage();
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(BOOK_COLLECTION[0]);
  const [hoveredTitle, setHoveredTitle] = useState<string | null>(null);
  const [contextLost, setContextLost] = useState(false);

  const selectedIdRef = useRef<string | null>(BOOK_COLLECTION[0].id);
  selectedIdRef.current = selectedBook?.id ?? null;
  const selectedBookAz = selectedBook ? AZ_BOOKS[selectedBook.id] : undefined;

  const { registerHeavyWebGL, unregisterHeavyWebGL } = useUniverse();

  useEffect(() => {
    registerHeavyWebGL('bookshelf');
    return () => unregisterHeavyWebGL('bookshelf');
  }, [registerHeavyWebGL, unregisterHeavyWebGL]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = Math.max(280, container.clientWidth);
    const height = Math.max(360, container.clientHeight);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf8eaef);
    scene.fog = new THREE.FogExp2(0xf8eaef, 0.045);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 60);
    camera.position.set(0, 0.12, 4.9);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => setContextLost(false);
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmrem.dispose();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minAzimuthAngle = -Math.PI / 5;
    controls.maxAzimuthAngle = Math.PI / 5;
    controls.minPolarAngle = Math.PI / 2.7;
    controls.maxPolarAngle = Math.PI / 1.75;

    // 3-Point Warm Study Lighting Rig
    const hemi = new THREE.HemisphereLight(0xfff6f9, 0x5d3b49, 1.05);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffeed6, 2.2);
    keyLight.position.set(3.2, 4.8, 4.4);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -2.6;
    keyLight.shadow.camera.right = 2.6;
    keyLight.shadow.camera.top = 2.6;
    keyLight.shadow.camera.bottom = -2.6;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf6c5da, 0.95);
    rimLight.position.set(-3.4, 2.2, -2.6);
    scene.add(rimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const woodTex = createWoodGrainTexture('#b97e8f', '#8b5163');
    woodTex.anisotropy = maxAniso;
    const backWoodTex = createWoodGrainTexture('#965c6e', '#754152');
    backWoodTex.anisotropy = maxAniso;
    const pagesTex = createPagesTexture();
    pagesTex.anisotropy = maxAniso;

    const shelfWoodMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.48,
      metalness: 0.05,
    });
    const backWoodMat = new THREE.MeshStandardMaterial({
      map: backWoodTex,
      roughness: 0.65,
      metalness: 0.04,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc99352,
      roughness: 0.24,
      metalness: 0.85,
    });
    const pageEdgeMat = new THREE.MeshStandardMaterial({
      map: pagesTex,
      roughness: 0.82,
      metalness: 0.01,
    });

    // Composite Multi-Part Rosewood Bookcase Group
    const shelfGroup = new THREE.Group();
    scene.add(shelfGroup);

    const backPanel = new THREE.Mesh(new THREE.BoxGeometry(3.6, 2.9, 0.08), backWoodMat);
    backPanel.position.set(0, 0, -0.44);
    backPanel.receiveShadow = true;

    const leftPillar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.9, 0.92), shelfWoodMat);
    leftPillar.position.set(-1.74, 0, 0);
    leftPillar.castShadow = true;
    leftPillar.receiveShadow = true;

    const rightPillar = leftPillar.clone();
    rightPillar.position.set(1.74, 0, 0);

    // Molded Crown Cornice + Lower Base
    const crownLower = new THREE.Mesh(new THREE.BoxGeometry(3.74, 0.12, 0.98), shelfWoodMat);
    crownLower.position.set(0, 1.4, 0.02);
    const crownUpper = new THREE.Mesh(new THREE.BoxGeometry(3.88, 0.09, 1.04), shelfWoodMat);
    crownUpper.position.set(0, 1.5, 0.04);

    const midPlank = new THREE.Mesh(new THREE.BoxGeometry(3.46, 0.11, 0.9), shelfWoodMat);
    midPlank.position.set(0, -0.02, 0);
    midPlank.receiveShadow = true;
    midPlank.castShadow = true;

    const bottomPlank = new THREE.Mesh(new THREE.BoxGeometry(3.72, 0.14, 0.98), shelfWoodMat);
    bottomPlank.position.set(0, -1.38, 0.03);
    bottomPlank.receiveShadow = true;

    // Brass Shelf Lip Trim & Decorative Brass Bookend
    const midBrassTrim = new THREE.Mesh(new THREE.BoxGeometry(3.34, 0.026, 0.03), brassMat);
    midBrassTrim.position.set(0, -0.02, 0.455);
    const botBrassTrim = midBrassTrim.clone();
    botBrassTrim.position.set(0, -1.38, 0.525);

    // Small ceramic vase & brass bookend prop on lower shelf right edge
    const bookendL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.48, 0.56), brassMat);
    bookendL.position.set(1.24, -1.07, -0.02);
    bookendL.castShadow = true;
    const bookendBase = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.03, 0.56), brassMat);
    bookendBase.position.set(1.33, -1.295, -0.02);

    const vaseGeo = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.0, 0),
        new THREE.Vector2(0.11, 0),
        new THREE.Vector2(0.15, 0.14),
        new THREE.Vector2(0.09, 0.29),
        new THREE.Vector2(0.07, 0.36),
        new THREE.Vector2(0.09, 0.39),
      ],
      18
    );
    const vaseMat = new THREE.MeshStandardMaterial({
      color: 0xf7dde6,
      roughness: 0.25,
      metalness: 0.08,
    });
    const vaseMesh = new THREE.Mesh(vaseGeo, vaseMat);
    vaseMesh.position.set(1.38, -1.31, 0.14);
    vaseMesh.castShadow = true;

    shelfGroup.add(
      backPanel,
      leftPillar,
      rightPillar,
      crownLower,
      crownUpper,
      midPlank,
      bottomPlank,
      midBrassTrim,
      botBrassTrim,
      bookendL,
      bookendBase,
      vaseMesh
    );

    // Multi-Part Physical 3D Books Builder
    interface BookEntry {
      item: BookItem;
      group: THREE.Group;
      hitMesh: THREE.Mesh;
      restPos: THREE.Vector3;
      restTiltZ: number;
      textures: THREE.Texture[];
    }

    const bookEntries: BookEntry[] = [];
    const hitMeshes: THREE.Mesh[] = [];

    const row0Books = BOOK_COLLECTION.filter((b) => b.shelfRow === 0);
    const row1Books = BOOK_COLLECTION.filter((b) => b.shelfRow === 1);

    const placeShelfRow = (books: BookItem[], shelfTopY: number, centerOffsetX: number) => {
      const spacing = 0.44;
      const startX = centerOffsetX - ((books.length - 1) * spacing) / 2;

      books.forEach((book, i) => {
        const w = book.thickness;
        const h = 0.98 * book.heightScale;
        const d = 0.68;
        const x = startX + i * spacing;
        const y = shelfTopY + h / 2;
        const z = -0.02 + (i % 2 === 0 ? 0.01 : -0.02);

        const bookGroup = new THREE.Group();

        const spineTex = createSpineTexture(book);
        spineTex.anisotropy = maxAniso;
        const frontTex = createCoverSlotTexture(book);
        frontTex.anisotropy = maxAniso;
        const entryTextures: THREE.Texture[] = [spineTex, frontTex];

        const spineMat = new THREE.MeshStandardMaterial({
          map: spineTex,
          roughness: 0.52,
          metalness: 0.06,
        });
        const frontCoverMat = new THREE.MeshStandardMaterial({
          map: frontTex,
          roughness: 0.48,
          metalness: 0.05,
        });

        if (book.coverImage) {
          const loader = new THREE.TextureLoader();
          loader.load(book.coverImage, (loadedTex) => {
            if (disposed) {
              loadedTex.dispose();
              return;
            }
            loadedTex.colorSpace = THREE.SRGBColorSpace;
            loadedTex.anisotropy = maxAniso;
            frontCoverMat.map = loadedTex;
            frontCoverMat.needsUpdate = true;
            entryTextures.push(loadedTex);
          });
        }

        const boardMat = new THREE.MeshStandardMaterial({
          color: book.spineColor,
          roughness: 0.58,
          metalness: 0.04,
        });

        const boardThick = 0.022;

        // 1. Recessed Cream Page Block inside covers
        const pageBlock = new THREE.Mesh(
          new THREE.BoxGeometry(w - boardThick * 1.9, h - 0.04, d - 0.03),
          pageEdgeMat
        );
        pageBlock.position.set(0, 0, -0.01);
        pageBlock.castShadow = true;
        pageBlock.receiveShadow = true;

        // 2. Front Cover Board (+X face carries cover art/slot)
        const frontBoard = new THREE.Mesh(new THREE.BoxGeometry(boardThick, h, d), [
          frontCoverMat,
          boardMat,
          boardMat,
          boardMat,
          boardMat,
          boardMat,
        ]);
        frontBoard.position.set(w / 2 - boardThick / 2, 0, 0);
        frontBoard.castShadow = true;

        // 3. Back Cover Board (-X)
        const backBoard = new THREE.Mesh(new THREE.BoxGeometry(boardThick, h, d), boardMat);
        backBoard.position.set(-w / 2 + boardThick / 2, 0, 0);
        backBoard.castShadow = true;

        // 4. Rounded Physical Spine Shell facing visitor (+Z)
        const spineRadius = w / 2;
        const spineCyl = new THREE.Mesh(
          new THREE.CylinderGeometry(spineRadius, spineRadius, h, 16, 1, false, -Math.PI / 2, Math.PI),
          spineMat
        );
        spineCyl.position.set(0, 0, d / 2 - 0.015);
        spineCyl.castShadow = true;

        // 5. Raised Gilded Spine Ribs (Top & Bottom)
        const ribGeo = new THREE.CylinderGeometry(
          spineRadius + 0.008,
          spineRadius + 0.008,
          0.025,
          16,
          1,
          false,
          -Math.PI / 2,
          Math.PI
        );
        const topRib = new THREE.Mesh(ribGeo, brassMat);
        topRib.position.set(0, h * 0.34, d / 2 - 0.015);
        const botRib = new THREE.Mesh(ribGeo, brassMat);
        botRib.position.set(0, -h * 0.34, d / 2 - 0.015);

        // 6. Invisible clean raycast proxy box for reliable hover/click
        const hitBox = new THREE.Mesh(
          new THREE.BoxGeometry(w + 0.04, h + 0.03, d + 0.06),
          new THREE.MeshBasicMaterial({ visible: false })
        );
        hitBox.userData.bookId = book.id;

        bookGroup.add(pageBlock, frontBoard, backBoard, spineCyl, topRib, botRib, hitBox);

        const tiltZ = i === books.length - 1 ? 0.055 : i % 2 === 0 ? -0.018 : 0.014;
        bookGroup.position.set(x, y, z);
        bookGroup.rotation.z = tiltZ;
        shelfGroup.add(bookGroup);

        hitMeshes.push(hitBox);
        bookEntries.push({
          item: book,
          group: bookGroup,
          hitMesh: hitBox,
          restPos: new THREE.Vector3(x, y, z),
          restTiltZ: tiltZ,
          textures: entryTextures,
        });
      });
    };

    placeShelfRow(row0Books, 0.038, 0);
    placeShelfRow(row1Books, -1.31, -0.35);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let hoveredBookId: string | null = null;
    let lastMoveCheck = 0;

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastMoveCheck < 45) return;
      lastMoveCheck = now;

      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      const hitId = hits.length > 0 ? (hits[0].object.userData.bookId as string) : null;
      if (hitId !== hoveredBookId) {
        hoveredBookId = hitId;
        renderer.domElement.style.cursor = hitId ? 'pointer' : 'grab';
        const match = BOOK_COLLECTION.find((b) => b.id === hitId) || null;
        setHoveredTitle(match ? `${match.title} — ${match.author}` : null);
      }
    };

    const handlePointerClick = (e: MouseEvent) => {
      updatePointer(e.clientX, e.clientY);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      if (hits.length > 0) {
        const bookId = hits[0].object.userData.bookId as string;
        const found = BOOK_COLLECTION.find((b) => b.id === bookId);
        if (found) {
          journalAudio.playSparkle(BOOK_COLLECTION.indexOf(found));
          setSelectedBook(found);
        }
      }
    };

    renderer.domElement.addEventListener('pointermove', handlePointerMove);
    renderer.domElement.addEventListener('click', handlePointerClick);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) return;
        const st = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (st === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(0.05, clock.getDelta());
      const activeId = selectedIdRef.current;

      for (const entry of bookEntries) {
        const isSelected = entry.item.id === activeId;
        const isHovered = entry.item.id === hoveredBookId;

        const targetZ = isSelected ? 0.68 : isHovered ? 0.26 : entry.restPos.z;
        const targetY = isSelected ? entry.restPos.y + 0.04 : isHovered ? entry.restPos.y + 0.015 : entry.restPos.y;
        const targetRotY = isSelected ? -Math.PI / 2.18 : 0;
        const targetTiltZ = isSelected ? 0 : entry.restTiltZ;

        entry.group.position.z = THREE.MathUtils.damp(entry.group.position.z, targetZ, 7.5, dt);
        entry.group.position.y = THREE.MathUtils.damp(entry.group.position.y, targetY, 7.5, dt);
        entry.group.rotation.y = THREE.MathUtils.damp(entry.group.rotation.y, targetRotY, 7.5, dt);
        entry.group.rotation.z = THREE.MathUtils.damp(entry.group.rotation.z, targetTiltZ, 7.5, dt);
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = window.requestAnimationFrame(tick);
    };

    tick();

    const handleResize = () => {
      if (!container || disposed) return;
      const w = Math.max(260, container.clientWidth);
      const h = Math.max(320, container.clientHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('click', handlePointerClick);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.dispose();
      envTarget.dispose();
      woodTex.dispose();
      backWoodTex.dispose();
      pagesTex.dispose();
      bookEntries.forEach((b) => b.textures.forEach((t) => t.dispose()));
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const m = obj as THREE.Mesh;
          m.geometry.dispose();
          if (Array.isArray(m.material)) m.material.forEach((mt) => mt.dispose());
          else m.material.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* 3D Bookshelf Viewport */}
      <div className="lg:col-span-7">
        <div className="relative overflow-hidden border-2 border-[#d4aebf] bg-[#f8eaef] shadow-inner">
          {contextLost ? (
            <div className="flex h-[370px] items-center justify-center p-6 text-center text-sm text-[var(--ink-soft)]">
              {isAz
                ? '3D görünüş dayandırıldı — ətraflı məlumat üçün sağdan kitab adını seçin.'
                : '3D context paused — select a book title on the right to inspect details.'}
            </div>
          ) : (
            <div
              ref={mountRef}
              className="h-[370px] w-full"
              aria-label={
                isAz
                  ? 'İnteraktiv Three.js 3D kitab rəfi. Kitabı irəli çəkmək üçün üzərinə gəlin, üz qabığını çevirmək üçün klikləyin.'
                  : 'Interactive Three.js 3D bookshelf. Hover to slide a book forward, click to turn its cover toward you.'
              }
            />
          )}

          {hoveredTitle && (
            <div className="pointer-events-none absolute top-3 left-3 bg-[#28141e]/90 px-3 py-1 text-xs font-medium text-white shadow">
              {hoveredTitle}
            </div>
          )}
        </div>
        <p className="mt-2 text-xs text-[var(--ink-soft)]">
          {isAz
            ? 'Kitabı irəli sürüşdürmək üçün kötüyünün üzərinə gəlin, üz qabığını özünüzə çevirmək üçün klikləyin və ya baxış bucağını dəyişmək üçün yumşaq şəkildə sürüşdürün.'
            : 'Hover any spine to slide a book gently forward, click to rotate its cover toward you, or drag softly to change the viewing angle.'}
        </p>
      </div>

      {/* Library Catalogue Slip & Real Cover Panel */}
      <div className="paper-lined flex flex-col justify-between gap-4 border border-[#dfc0cd] p-5 shadow-sm lg:col-span-5">
        {selectedBook ? (
          <div className="space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-num text-[11px] font-semibold uppercase tracking-wider text-[var(--rose-accent)]">
                {isAz ? 'Nailənin Kitab Rəfi · Kitabxana Kartı' : "Naila's Bookshelf · Library Card"}
              </span>
              {(isAz && selectedBookAz?.collectionTag ? selectedBookAz.collectionTag : selectedBook.collectionTag) && (
                <span className="font-hand border border-dashed border-[#cfa3b6] bg-[#fff5f9] px-2 py-0.5 text-sm leading-none text-[var(--rose-accent)]">
                  {isAz && selectedBookAz?.collectionTag
                    ? selectedBookAz.collectionTag
                    : selectedBook.collectionTag}
                </span>
              )}
            </div>

            {/* Cover Photo & Core Book Details */}
            <div className="flex items-start gap-4 border border-[#e3c6d2] bg-[#fffdf9]/95 p-3.5 shadow-xs">
              {selectedBook.coverImage ? (
                <img
                  src={selectedBook.coverImage}
                  alt={`${(isAz && selectedBookAz?.displayTitle) || selectedBook.displayTitle || selectedBook.title}`}
                  className="h-32 w-22 shrink-0 border border-[#d8b4c4] object-cover shadow-md"
                />
              ) : (
                <div
                  className="flex h-32 w-22 shrink-0 flex-col items-center justify-center border border-[#d6b7c3] p-1 text-center text-[10px] font-semibold text-white shadow-sm"
                  style={{ backgroundColor: selectedBook.spineColor }}
                >
                  <span>{selectedBook.title}</span>
                </div>
              )}

              <div className="min-w-0 flex-1 space-y-1">
                <h4 className="font-display text-2xl font-semibold leading-tight text-[var(--ink-plum)]">
                  {(isAz && selectedBookAz?.displayTitle) ||
                    selectedBook.displayTitle ||
                    selectedBook.title}
                </h4>
                <p className="text-xs font-medium text-[var(--ink-soft)]">
                  {isAz ? 'Müəllif:' : 'Author:'}{' '}
                  <span className="text-[var(--ink-plum)]">{selectedBook.author}</span>
                </p>
                <div className="pt-1">
                  <div className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--ink-soft)]">
                    {isAz ? 'Mənim qiymətim' : 'My rating'}
                  </div>
                  <div
                    className="text-sm font-semibold tracking-wide text-[#c88227]"
                    aria-label={
                      isAz
                        ? `Mənim qiymətim: 5 üzərindən ${selectedBook.rating}`
                        : `My rating: ${selectedBook.rating} out of 5`
                    }
                  >
                    {isAz && selectedBookAz
                      ? selectedBookAz.ratingDisplay
                      : selectedBook.ratingDisplay}
                  </div>
                </div>
              </div>
            </div>

            {/* Book / Series Synopsis */}
            <div className="border-l-2 border-[#d48ba6] bg-[#fffaf7]/85 pl-3.5 pr-2 py-2">
              <div className="font-mono-num text-[10px] font-semibold uppercase tracking-wider text-[var(--rose-accent)]">
                {isAz && selectedBookAz ? selectedBookAz.synopsisLabel : selectedBook.synopsisLabel}
              </div>
              <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-[var(--ink-plum)]">
                {isAz && selectedBookAz ? selectedBookAz.synopsis : selectedBook.synopsis}
              </p>
            </div>

            {/* Verified Book Quotations — Vintage Paper Slip */}
            <BookReflectionsSlip
              bookId={selectedBook.id}
              bookTitle={selectedBook.title}
              author={selectedBook.author}
              reflections={selectedBook.reflections}
              quoteLanguage={isAz ? selectedBook.quoteLanguageAz : selectedBook.quoteLanguage}
              editionNote={isAz ? selectedBook.quoteEditionNoteAz : selectedBook.quoteEditionNote}
            />
          </div>
        ) : null}

        <div className="border-t border-dashed border-[#d9b3c3] pt-3">
          <div className="mb-2 text-xs font-semibold text-[var(--ink-plum)]">
            {isAz ? 'Rəfdən kitab seçin:' : 'Pick a book from the shelf:'}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {BOOK_COLLECTION.map((book) => (
              <button
                key={book.id}
                type="button"
                onClick={() => {
                  journalAudio.playSparkle(BOOK_COLLECTION.indexOf(book));
                  setSelectedBook(book);
                }}
                className={`border px-2.5 py-1 text-xs transition cursor-pointer ${
                  selectedBook?.id === book.id
                    ? 'border-[var(--rose-accent)] bg-[var(--rose-accent)] text-white font-semibold'
                    : 'border-[#dfb8c8] bg-white text-[var(--ink-plum)] hover:border-[var(--rose-accent)]'
                }`}
              >
                {book.title}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
