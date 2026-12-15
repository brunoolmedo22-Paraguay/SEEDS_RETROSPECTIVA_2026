"""Extrai as séries de despacho GRAVADAS das rodadas reais dos exemplos C4 e C5 do SEEDS (somente leitura).

Uso (raiz do repositório):  python3 -I FERRAMENTAS/preparar_dados_seeds.py

Fonte: instantâneas `ACERVO/08_RESULTADOS/*.seeds2snapshot.zip` (exemplos hipotéticos entregues com o SEEDS).
O zip é aberto num diretório temporário e o banco SQLite é lido em modo `ro`; nada é recalculado:
os valores são os de `v2/intervalos.csv` e `v2/fronteiras.csv` da rodada CONCLUÍDA mais recente.
Somas por tipo de recurso (arranjos FV, bancos, unidades PEMFC) são as únicas derivações e estão rotuladas.
São simulações algébricas offline de ensaio (rótulo da própria rodada), não operação física.
"""
from pathlib import Path
import csv, io, json, sqlite3, tempfile, zipfile, zlib, hashlib

ROOT = Path(__file__).resolve().parents[1]
CASOS = {
    "c4": ROOT / "ACERVO/08_RESULTADOS/C4_Carga_CT046_Solar_Bateria_Rede.seeds2snapshot.zip",
    "c5": ROOT / "ACERVO/08_RESULTADOS/C5_EMB_H2_120_Embarcacao_hibrida.seeds2snapshot.zip",
}
OUT = ROOT / "video/src/data"


def blob(c, run, name):
    row = c.execute("select content, encoding from scenario_run_data where run_uid=? and name=?", (run, name)).fetchone()
    data, enc = row
    return (zlib.decompress(data) if enc == "zlib" else data).decode("utf-8")


def num(v):
    return None if v in ("", None) else float(v)  # ausente continua ausente (nunca vira zero)


for caso, zp in CASOS.items():
    with tempfile.TemporaryDirectory() as td:
        with zipfile.ZipFile(zp) as z:
            z.extract("seeds2.db", td)
        c = sqlite3.connect(f"file:{td}/seeds2.db?mode=ro", uri=True)
        run, created = c.execute("select run_uid, created_at from scenario_runs where state='concluida' order by created_at desc limit 1").fetchone()
        man = json.loads(c.execute("select manifest from scenario_runs where run_uid=?", (run,)).fetchone()[0])
        mg = json.loads(c.execute("select document from microgrid order by revision desc limit 1").fetchone()[0])
        rows = list(csv.DictReader(io.StringIO(blob(c, run, "v2/intervalos.csv"))))
        fr = list(csv.DictReader(io.StringIO(blob(c, run, "v2/fronteiras.csv"))))
        c.close()
    cols = rows[0].keys()
    def soma(suf):
        ks = [k for k in cols if k.endswith(suf)]
        if not ks:
            return None
        out = []
        for r in rows:
            vs = [num(r[k]) for k in ks]
            out.append(None if any(v is None for v in vs) else sum(vs))
        return out
    serie = lambda k: [num(r[k]) for r in rows] if k in cols else None
    soc_k = [k for k in fr[0].keys() if k.endswith("|soc")]
    d = {
        "_fonte": f"{zp.name} · rodada {run} ({created}) · v2/intervalos.csv, v2/fronteiras.csv",
        "_sha256_instantanea": hashlib.sha256(zp.read_bytes()).hexdigest(),
        "_natureza": "simulação algébrica offline de ensaio (rótulo da rodada); não é operação física",
        "microrrede": mg["installation"].get("name"),
        "descricao": mg["installation"].get("description"),
        "inicio_local": rows[0]["inicio_local"],
        "n": len(rows),
        "t_local": [r["inicio_local"] for r in rows],
        "demanda_kW": serie("demanda_realizada_kW"),
        "fv_kW": soma("|P_R_kW"),
        "fv_disponivel_kW": soma("|A_utilizavel_kW"),
        "bat_carga_kW": soma("|P_c_kW"),
        "bat_descarga_kW": soma("|P_d_kW"),
        "pemfc_kW": soma("|p_kW"),
        "h2_acum_kg": soma("|m_h2_acum_kg"),
        "rede_importacao_kW": serie("pcc_importacao_realizada_kW"),
        "tarifa_R_kWh": serie("tarifa_importacao_decisao_R_kWh"),
        "custo_intervalo_R": serie("custo_realizado_intervalo_R"),
        "custo_acumulado_R": serie("custo_realizado_acumulado_R"),
        "soc": [num(f[soc_k[0]]) for f in fr] if soc_k else None,
        "_derivados": "fv_kW, fv_disponivel_kW, bat_*, pemfc_kW, h2_acum_kg = somas por tipo de recurso das colunas gravadas",
    }
    (OUT / f"{caso}.json").write_text(json.dumps(d, ensure_ascii=False), encoding="utf-8")
    print(caso, d["microrrede"], d["n"], "intervalos; custo final", d["custo_acumulado_R"][-1])

# ------------------------------------------------------------------ C6 (somente entradas + números oficiais)
# Não há saídas de despacho do C6 no acervo: usam-se as entradas reais (demanda SIN/100, tarifa sintética)
# e os números oficiais validados (rodadas C6-A 6f164853 e C6-B 4713c3e1).
import csv
C6 = ROOT / "ACERVO" / "08_RESULTADOS" / "C6"
if C6.exists():
    def col(nome, k):
        with open(C6 / nome, encoding="utf-8") as fh:
            return [float(r[k]) for r in csv.DictReader(fh)]
    par = json.loads((C6 / "C6_parametros_validados.json").read_text(encoding="utf-8"))
    d6 = {
        "_fonte": "ACERVO/08_RESULTADOS/C6 · C6_demanda_SIN_escalada_100_96x15min.csv, C6_tarifa_final_96x15min.csv, C6_parametros_validados.json",
        "_natureza": "entradas do ensaio (demanda do SIN digitalizada e escalada; tarifa SINTÉTICA) e resultados oficiais; simulação algébrica offline",
        "n": 96,
        "demanda_MW": [v / 1000 for v in col("C6_demanda_SIN_escalada_100_96x15min.csv", "demand_kW")],
        "tarifa_R_kWh": col("C6_tarifa_final_96x15min.csv", "tarifa_R_por_kWh"),
        "fv_MWp": par["fotovoltaica"]["potencia_instalada_MWp"],
        "modulos": par["fotovoltaica"]["quantidade_modulos"],
        "bess_MWh": par["bess"]["energia_nominal_MWh"],
        "bess_MW": par["bess"]["potencia_operativa_MW"],
        "custo_sem_bess_R": par["rodadas_finais"]["C6_A"]["custo_R"],
        "custo_com_bess_R": par["rodadas_finais"]["C6_B"]["custo_R"],
        "economia_R": par["conclusao"]["economia_R"],
        "economia_pct": par["conclusao"]["economia_pct_arredondado"],
        "avaliacao": par["conclusao"]["avaliacao"],
    }
    (OUT / "c6.json").write_text(json.dumps(d6, ensure_ascii=False), encoding="utf-8")
    print("c6 entradas", len(d6["demanda_MW"]), "intervalos; economia", d6["economia_R"])
