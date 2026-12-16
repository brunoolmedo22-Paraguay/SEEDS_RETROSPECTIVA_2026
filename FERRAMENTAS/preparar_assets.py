"""Prepara os assets do vídeo a partir do ACERVO (não altera os originais).

Uso (a partir da raiz do repositório):  python3 -I FERRAMENTAS/preparar_assets.py

- Logotipos institucionais e do SEEDS: cópia fiel, apenas com recorte das margens
  transparentes (sem alterar cor, proporção ou desenho).
- Energy Multimodel: desde a R02 as bancadas são RECONSTRUÍDAS em vetor (Remotion);
  as capturas reais ficam no ACERVO apenas como referência de conteúdo.
- Escreve video/public/img/manifesto_assets.json com origem, recorte e SHA-256.

Materiais de divulgação vão para video/public/img/divulgacao (versionado; repositório
público por decisão do responsável). PDFs e materiais confidenciais nunca são versionados.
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
src = LOG / "05_UFPB.png"  # fundo branco opaco: só as margens brancas são recortadas
_u = Image.open(src).convert("RGB")
_m = _u.point(lambda v: 255 if v < 245 else 0).convert("L").point(lambda v: 255 if v else 0)
_l, _t, _r, _b = _m.getbbox()
_box = (max(0, _l - 6), max(0, _t - 6), min(_u.width, _r + 6), min(_u.height, _b + 6))
save(_u.crop(_box), OUT / "logos" / "05_UFPB.png", src, "logotipo original; margens brancas recortadas", list(_box))

trim_alpha(AC / "01_INSTITUCIONAL" / "logo_partes" / "emblema.png", OUT / "seeds" / "emblema.png", "emblema oficial SEEDS")
trim_alpha(AC / "01_INSTITUCIONAL" / "logo_partes" / "palavra.png", OUT / "seeds" / "palavra.png", "palavra oficial SEEDS")
src = AC / "01_INSTITUCIONAL" / "SEEDS_logo_oficial.png"
save(Image.open(src).convert("RGBA"), OUT / "seeds" / "SEEDS_logo_oficial.png", src, "logo oficial completo")
# versão com fundo transparente (o PNG oficial tem fundo branco opaco): desmultiplicação pelo branco,
# preserva cores e antisserrilhado; recorta as margens.
import numpy as np
_a = np.asarray(Image.open(src).convert("RGB"), dtype=float)
_al = np.clip((255 - _a.min(axis=2) - 8) / 247 * 1.6, 0, 1)  # limiar: ruído quase branco → transparente
_rgb = np.clip((_a - 255 * (1 - _al[..., None])) / np.maximum(_al, 1e-3)[..., None], 0, 255)
_im = Image.fromarray(np.dstack([_rgb, _al * 255]).astype("uint8"), "RGBA")
_bb = _im.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
save(_im.crop(_bb), OUT / "seeds" / "SEEDS_logo_transparente.png", src, "logo oficial; fundo branco convertido em transparência", list(_bb))

(OUT / "manifesto_assets.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
print(len(manifest), "assets preparados em", OUT.relative_to(ROOT))

# ------------------------------------------- materiais de divulgação (R02)
# O repositório é público por decisão do responsável; materiais destinados à divulgação
# (capa do TCC, identidades dos congressos, captura do ModelLab, página do artigo CIM)
# podem ser versionados. Os PDFs continuam fora do Git.
import subprocess, tempfile
DIV = OUT / "divulgacao"
DIV.mkdir(parents=True, exist_ok=True)


def pdf_page(pdf: Path, page: int, dpi: int) -> Image.Image:
    with tempfile.TemporaryDirectory() as td:
        subprocess.run(["pdftoppm", "-r", str(dpi), "-png", "-f", str(page), "-l", str(page), "-singlefile", str(pdf), f"{td}/p"], check=True)
        return Image.open(f"{td}/p.png").convert("RGB")


div = []
def guarda(im, nome, origem, nota, **extra):
    dest = DIV / nome
    im.save(dest, optimize=True)
    div.append({"arquivo": f"img/divulgacao/{nome}", "origem": str(origem.relative_to(ROOT)), "nota": nota, "sha256": sha(dest), **extra})

tcc = AC / "07_SEEDS_E_TCC" / "TCC_BRUNO_OLMEDO_COMPLETO.pdf"
if tcc.exists():
    guarda(pdf_page(tcc, 1, 160), "tcc_capa.png", tcc, "capa do TCC (página 1)", pagina=1)
enc = AC / "04_MODELOS_E_ARTIGOS" / "ENCOM26_BRUNO_M_O_CHAVEZ_PEMFC.pdf"
if enc.exists():
    p1 = pdf_page(enc, 1, 200)
    guarda(p1.crop((2300, 30, 2615, 305)), "encom_logo.png", enc, "logotipo ENCOM (identidade do congresso)", pagina=1)
    # slides oficiais da apresentação (sem equações): título e figura das curvas de polarização
    guarda(pdf_page(enc, 1, 120), "encom_slide_titulo.png", enc, "apresentação ENCOM, slide 1 (título)", pagina=1)
    guarda(pdf_page(enc, 8, 120), "encom_slide_curvas.png", enc, "apresentação ENCOM, slide 8 (curvas de polarização: modelo × referência)", pagina=8)
cim = AC / "04_MODELOS_E_ARTIGOS" / "Olmedo_EnergiaSostenibleYEficienciaEnergetica_CIMUCAP2026.pdf"
if cim.exists():
    guarda(pdf_page(cim, 1, 170), "cim_artigo_p1.png", cim, "artigo CIM26, página 1", pagina=1)
src = AC / "04_MODELOS_E_ARTIGOS" / "CIM26_branding.png"
if src.exists():
    b = Image.open(src).convert("RGB")
    def sem_fundo(im):
        # fundo claro da página de identidade -> transparente (desmultiplicação pela cor do fundo)
        import numpy as np
        a = np.asarray(im, dtype=float)
        bg = np.median(np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]]), axis=0)
        d = np.abs(a - bg).max(axis=2)
        al = np.clip((d - 12) * 5.0, 0, 255) / 255.0  # limiar acima da variação do degradê do fundo
        safe = np.maximum(al, 1e-3)[..., None]
        rgb = np.clip((a - bg * (1 - al[..., None])) / safe, 0, 255)
        out = np.dstack([rgb, al * 255]).astype("uint8")
        return Image.fromarray(out, "RGBA")
    guarda(sem_fundo(b.crop((40, 44, 160, 170))), "cim26_emblema.png", src, "emblema CIM26 (recorte da identidade oficial)", recorte=[40, 44, 160, 170])
    guarda(sem_fundo(b.crop((200, 52, 585, 166))), "cim26_palavra.png", src, "palavra cim26 (recorte da identidade oficial)", recorte=[200, 52, 585, 166])
src = AC / "04_MODELOS_E_ARTIGOS" / "PEMFC_ModelLab_v0.5.0.png"
if src.exists():
    guarda(Image.open(src).convert("RGB"), "modellab_v050.png", src, "captura real do PEMFC ModelLab v0.5.0 (referência de conteúdo)")
(DIV / "manifesto_divulgacao.json").write_text(json.dumps(div, ensure_ascii=False, indent=2), encoding="utf-8")
print(len(div), "materiais de divulgação em", DIV.relative_to(ROOT))
