"""Converte os perfis de ENTRADA de exemplo das bancadas do Energy Multimodel em JSON para o Remotion.

Uso (raiz do repositório):  python3 -I FERRAMENTAS/preparar_dados_bancadas.py

Origem: arquivos `Dados_exemplo/*.csv` do repositório privado brunoolmedo22-paraguay/seeds_energy_multimodel
(commit ce5cc33240901550895cd8448c0e0e4861ea823e), copiados SEM alteração para
ACERVO/05_ENERGY_MULTIMODEL/dados_exemplo/ (somente leitura; o repositório de origem não foi modificado).
São perfis de entrada sintéticos/de exemplo que acompanham a aplicação, não medições.

As curvas de SAÍDA da bancada Solar (três modelos) foram DIGITALIZADAS da captura real
benches-solar-comparison-three-models.png (amostras a cada 15 min; ±10 W de incerteza de leitura).
Para a produção final, recomenda-se regenerá-las executando a bancada sobre PREVISAO_SOLAR_120min_12.csv.
Nenhum valor é alterado para fins estéticos.
"""
from pathlib import Path
import csv, hashlib, json

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "ACERVO" / "05_ENERGY_MULTIMODEL" / "dados_exemplo"
OUT = ROOT / "video" / "src" / "data" / "bancadas.json"


def ler(nome, sep):
    p = SRC / nome
    with p.open(encoding="utf-8-sig") as fh:
        rows = list(csv.DictReader(fh, delimiter=sep))
    return rows, hashlib.sha256(p.read_bytes()).hexdigest()


dados = {"_origem": "ver FERRAMENTAS/preparar_dados_bancadas.py", "arquivos": {}}
r, h = ler("perfil_termico_usina_exemplo_30min.csv", ";")
dados["termica"] = {"passo_min": 30, "inicio": r[0]["timestamp"], "p_mw": [float(x["power_requested_mw"]) for x in r],
                    "inflex_mw": [float(x["inflexibility_mw"]) for x in r], "pmax_mw": 300.0, "cvu": 420.0}
dados["arquivos"]["perfil_termico_usina_exemplo_30min.csv"] = h
r, h = ler("perfil_h2_pemfc_exemplo.csv", ",")
dados["h2"] = {"passo_min": 1, "inicio": r[0]["timestamp"], "p_kw": [float(x["P_FC_requested_kW"]) for x in r]}
dados["arquivos"]["perfil_h2_pemfc_exemplo.csv"] = h
r, h = ler("perfil_bateria_exemplo_10s.csv", ",")
dados["bateria"] = {"passo_s": 10, "inicio": r[0]["timestamp"], "i_a": [float(x["current_A"]) for x in r]}
dados["arquivos"]["perfil_bateria_exemplo_10s.csv"] = h
r, h = ler("perfil_eolico_sintetico_ceara_1_semana_10min.csv", ";")
dados["eolica"] = {"passo_min": 10, "inicio": r[0]["timestamp"], "v_ms": [float(x["wind_speed"]) for x in r]}
dados["arquivos"]["perfil_eolico_sintetico_ceara_1_semana_10min.csv"] = h
r, h = ler("PREVISAO_SOLAR_120min_12.csv", ";")
dados["solar_entrada"] = {"passo_min": 1, "inicio": r[0]["timestamp"], "ghi": [float(x["GHI"]) for x in r], "tamb": [float(x["Tamb"]) for x in r]}
dados["arquivos"]["PREVISAO_SOLAR_120min_12.csv"] = h
# Saída da bancada Solar — digitalizada da captura real (12:00 → 13:59, a cada 15 min; último ponto 13:59).
dados["solar_saida"] = {
    "origem": "digitalizado de ACERVO/05_ENERGY_MULTIMODEL/benches-solar-comparison-three-models.png",
    "t_min": [0, 15, 30, 45, 60, 75, 90, 105, 119],
    "m1_w": [3476, 3462, 3448, 3414, 3352, 3248, 3117, 3007, 2890],
    "m2_w": [3062, 3055, 3028, 2993, 2938, 2869, 2779, 2683, 2586],
    "m3_w": [3110, 3097, 3069, 3034, 2979, 2910, 2821, 2724, 2628],
}
OUT.parent.mkdir(parents=True, exist_ok=True)
OUT.write_text(json.dumps(dados, ensure_ascii=False, indent=1), encoding="utf-8")
print("ok", OUT.relative_to(ROOT))
