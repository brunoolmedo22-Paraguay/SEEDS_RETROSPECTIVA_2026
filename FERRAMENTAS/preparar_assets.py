"""Prepara os assets do vídeo a partir do ACERVO (não altera os originais).

Uso (a partir da raiz do repositório):  python3 -I FERRAMENTAS/preparar_assets.py

- Logotipos institucionais e do SEEDS: cópia fiel, apenas com recorte das margens
  transparentes (sem alterar cor, proporção ou desenho).
- Energy Multimodel: recortes ("cartões") das capturas reais das bancadas, mantendo os
  pixels originais. Coordenadas em pixels da captura original.
- Escreve video/public/img/manifesto_assets.json com origem, recorte e SHA-256.

Somente materiais de origem PÚBLICA vão para video/public/img (versionado).
Materiais de origem privada (TCC, capturas do repositório privado do SEEDS, artigos)
devem ir para video/public/privado/ (ignorado pelo Git).
"""
from pathlib import Path
import hashlib, json
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
AC = ROOT / "ACERVO"
OUT = ROOT / "video" / "public" / "img"
manifest = []


def sha(p: Path) -> str:
    return hashlib.sha256(p.read_bytes()).hexdigest()


def save(im: Image.Image, dest: Path, src: Path, nota: str, box=None):
    dest.parent.mkdir(parents=True, exist_ok=True)
    im.save(dest, optimize=True)
    manifest.append({
        "arquivo": str(dest.relative_to(ROOT / "video" / "public")),
        "origem": str(src.relative_to(ROOT)),
        "sha256_origem": sha(src),
        "recorte_px": box,
        "tamanho": list(im.size),
        "nota": nota,
    })


def trim_alpha(src: Path, dest: Path, nota: str, pad: int = 4):
    im = Image.open(src).convert("RGBA")
    bbox = im.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
    if bbox:
        l, t, r, b = bbox
        bbox = (max(0, l - pad), max(0, t - pad), min(im.width, r + pad), min(im.height, b + pad))
        im = im.crop(bbox)
    save(im, dest, src, nota, list(bbox) if bbox else None)


# ---------------------------------------------------------------- logotipos
LOG = AC / "01_INSTITUCIONAL" / "logos"
for name in ["01_CEAR", "02_Programa_verde", "03_LACA", "04_GPEnSE", "06_UNILA"]:
    trim_alpha(LOG / f"{name}.png", OUT / "logos" / f"{name}.png", "logotipo original; só margens transparentes recortadas")
src = LOG / "05_UFPB.png"  # fundo branco opaco: cópia sem alteração
save(Image.open(src).convert("RGB"), OUT / "logos" / "05_UFPB.png", src, "logotipo original (fundo branco opaco preservado)")

trim_alpha(AC / "01_INSTITUCIONAL" / "logo_partes" / "emblema.png", OUT / "seeds" / "emblema.png", "emblema oficial SEEDS")
trim_alpha(AC / "01_INSTITUCIONAL" / "logo_partes" / "palavra.png", OUT / "seeds" / "palavra.png", "palavra oficial SEEDS")
src = AC / "01_INSTITUCIONAL" / "SEEDS_logo_oficial.png"
save(Image.open(src).convert("RGBA"), OUT / "seeds" / "SEEDS_logo_oficial.png", src, "logo oficial completo")

# ---------------------------------------------------------- Energy Multimodel
EM = AC / "05_ENERGY_MULTIMODEL"
CROPS = {
    "solar": ("benches-solar-comparison-three-models.png", {
        "icone": (113, 168, 187, 242),
        "titulo": (320, 88, 596, 197),
        "config": (320, 207, 596, 548),
        "kpis": (611, 88, 1414, 200),
        "curva": (611, 196, 1414, 556),
        "energia": (320, 566, 674, 854),
        "eficiencia": (690, 566, 1044, 854),
        "diferenca": (1060, 566, 1414, 854),
    }),
    "bateria": ("benches-battery-2rc-result-tablet.png", {
        "icone": (114, 164, 186, 236),
        "titulo": (316, 99, 805, 227),
        "config": (316, 232, 475, 763),
        "perfil": (538, 232, 805, 710),
        "resultado": (310, 915, 810, 1062),
        "graficos": (314, 1066, 806, 1180),
    }),
    "eolica": ("benches-wind-result-tablet.png", {
        "icone": (114, 161, 186, 233),
        "titulo": (316, 99, 805, 194),
        "config": (316, 199, 509, 890),
        "execucao": (572, 199, 805, 1053),
        "dados": (316, 900, 509, 1180),
    }),
    "h2": ("benches-h2-result.png", {
        "icone": (114, 164, 186, 236),
        "titulo": (320, 99, 1414, 207),
        "config": (320, 212, 672, 599),
        "perfil": (735, 212, 1414, 623),
        "resultado": (318, 818, 1416, 942),
    }),
    "termica": ("benches-thermal-result.png", {
        "icone": (114, 164, 186, 236),
        "modo": (331, 62, 1404, 120),
        "recurso": (320, 138, 792, 831),
        "programa": (855, 138, 1414, 840),
        "executar": (320, 851, 1414, 1000),
    }),
}
for bench, (fname, boxes) in CROPS.items():
    src = EM / fname
    im = Image.open(src).convert("RGB")
    for key, box in boxes.items():
        save(im.crop(box), OUT / "em" / f"{bench}_{key}.png", src, "recorte de captura real da bancada", list(box))

(OUT / "manifesto_assets.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
print(len(manifest), "assets preparados em", OUT.relative_to(ROOT))

# ------------------------------------------------ materiais privados (não versionados)
import subprocess, tempfile
PRIV = ROOT / "video" / "public" / "privado"
PRIV.mkdir(parents=True, exist_ok=True)
priv = []


def pdf_page(pdf: Path, page: int, dpi: int) -> Image.Image:
    with tempfile.TemporaryDirectory() as td:
        subprocess.run(["pdftoppm", "-r", str(dpi), "-png", "-f", str(page), "-l", str(page), "-singlefile", str(pdf), f"{td}/p"], check=True)
        return Image.open(f"{td}/p.png").convert("RGB")


tcc = AC / "07_SEEDS_E_TCC" / "TCC_BRUNO_OLMEDO_COMPLETO.pdf"
if tcc.exists():
    pdf_page(tcc, 1, 160).save(PRIV / "tcc_capa.png", optimize=True)
    priv.append({"arquivo": "privado/tcc_capa.png", "origem": str(tcc.relative_to(ROOT)), "pagina": 1})
enc = AC / "04_MODELOS_E_ARTIGOS" / "ENCOM26_BRUNO_M_O_CHAVEZ_PEMFC.pdf"
if enc.exists():
    p1 = pdf_page(enc, 1, 200)  # 2667 x 1500
    p1.crop((2300, 30, 2615, 305)).save(PRIV / "encom_logo.png", optimize=True)  # logotipo ENCOM (identidade do congresso)
    pdf_page(enc, 8, 150).save(PRIV / "encom_slide08.png", optimize=True)
    pdf_page(enc, 6, 150).save(PRIV / "encom_slide06.png", optimize=True)
    priv.append({"arquivo": "privado/encom_*.png", "origem": str(enc.relative_to(ROOT)), "paginas": [1, 6, 8]})
(PRIV / "manifesto_privado.json").write_text(json.dumps(priv, ensure_ascii=False, indent=2), encoding="utf-8")
print(len(priv), "materiais privados em", PRIV.relative_to(ROOT), "(ignorado pelo Git)")
