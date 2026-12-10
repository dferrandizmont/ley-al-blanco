#!/usr/bin/env python3
"""Genera los listados de revisión humana sin modificar los JSON de origen.

Uso desde cualquier directorio: python tool/content/review_lists.py [--out DIR]
Solo usa la biblioteca estándar; salida determinista en UTF-8 con saltos LF.
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
EDITION = "GC-2020-11"
QUESTIONS = ROOT / "app/assets/content/armas" / EDITION / "questions.json"
EXPLANATIONS = ROOT / "tool/content/explanations" / EDITION
OUTPUT = ROOT / "docs/revision-explicaciones"
TEMAS = range(1, 8)
INSTRUCTIONS = [
    "1. Comprueba que la explicación es de redacción propia.",
    "2. Comprueba que el artículo citado existe y dice lo que se explica.",
    "3. Comprueba que la explicación no contradice la respuesta oficial.",
    "4. Si algo está mal, apúntalo junto a la pregunta.",
]


def load_topics() -> dict[int, list[dict]]:
    """Une las fuentes por id y rechaza duplicados o explicaciones ausentes."""
    questions = json.loads(QUESTIONS.read_text(encoding="utf-8"))
    topics: dict[int, list[dict]] = {tema: [] for tema in TEMAS}
    seen = set()
    for question in questions:
        qid = question["id"]
        if qid in seen:
            raise ValueError(f"Pregunta duplicada: {qid}")
        seen.add(qid)
        topics[question["tema"]].append(question)

    for tema, items in topics.items():
        entries = json.loads(
            (EXPLANATIONS / f"t{tema}.json").read_text(encoding="utf-8")
        )
        by_id = {}
        for entry in entries:
            qid = entry["id"]
            if qid in by_id:
                raise ValueError(f"Explicación duplicada: {qid}")
            by_id[qid] = entry
        if set(by_id) != {question["id"] for question in items}:
            raise ValueError(f"Los ids de preguntas y explicaciones no coinciden en t{tema}")
        joined = []
        for question in sorted(items, key=lambda item: item["id"]):
            entry = by_id[question["id"]]
            joined.append({
                **question,
                "explanation": entry["explanation"],
                "article": entry.get("article"),
                "reviewed": entry.get("reviewed", False),
                "notice": entry.get("notice", question.get("notice")),
                "flags": list(dict.fromkeys(
                    question.get("flags", []) + entry.get("flags", [])
                )),
            })
        topics[tema] = joined
    return topics


def question_lines(question: dict) -> list[str]:
    """Conserva literalmente enunciado, opciones y textos de las explicaciones."""
    checked = "x" if question["reviewed"] else " "
    lines = [
        f"### {question['id']}", "", f"- [{checked}] Revisada", "",
        "**Enunciado**", "", question["stem"], "",
    ]
    for index, option in enumerate(question["options"]):
        official = " (oficial)" if index == question["answer"] else ""
        lines.append(f"- {chr(ord('A') + index)}. {option}{official}")
    flags = question["flags"]
    article = "sin artículo" if "sin_articulo" in flags else (
        question["article"] or "pendiente de indicar"
    )
    lines.extend([
        "", "**Explicación**", "", question["explanation"], "",
        f"**Artículo:** {article}", "",
        f"**Flags:** {', '.join(flags) if flags else 'ninguno'}", "",
    ])
    notice = question.get("notice")
    if notice:
        # El banco usa {"es": texto}; las explicaciones usan directamente texto.
        if isinstance(notice, dict):
            notice = notice["es"]
        lines.extend(["**Aviso de reforma o discrepancia normativa**", "", notice, ""])
    lines.extend(["**Notas de revisión:**", ""])
    return lines


def generate(out: Path = OUTPUT) -> dict[int, tuple[int, int]]:
    topics = load_topics()
    counts = {
        tema: (sum(question["reviewed"] for question in items), len(items))
        for tema, items in topics.items()
    }
    documents = {}
    for tema, items in topics.items():
        reviewed, total = counts[tema]
        lines = [f"# Tema {tema} — Revisión de explicaciones", "", *INSTRUCTIONS, "",
                 f"Revisadas: {reviewed} / {total}. Edición: {EDITION}.", "",
                 "[Volver al índice](LEEME.md)", ""]
        for question in items:
            lines.extend(question_lines(question))
        documents[f"t{tema}.md"] = "\n".join(lines)

    reviewed = sum(count[0] for count in counts.values())
    total = sum(count[1] for count in counts.values())
    lines = ["# Revisión humana de las explicaciones", "", *INSTRUCTIONS, "",
             f"Edición: {EDITION}. Revisadas: {reviewed} / {total}.", "",
             "| Tema | Revisadas | Total |", "| --- | ---: | ---: |"]
    for tema, (done, size) in counts.items():
        lines.append(f"| [Tema {tema}](t{tema}.md) | {done} | {size} |")
    lines.extend([
        f"| **Total** | **{reviewed}** | **{total}** |", "",
        "Las casillas reflejan el campo `reviewed` de las explicaciones. "
        "Marcar una casilla aquí no modifica los JSON. Solo tras la revisión humana "
        "se puede actualizar `reviewed` a `true` en el fichero de explicaciones correspondiente.",
        "", "Para regenerar desde la raíz del repositorio:", "",
        "```sh", "python tool/content/review_lists.py", "```", "",
        "La regeneración sobrescribe estos listados, incluidas las casillas y notas "
        "añadidas a mano: guarda antes tus anotaciones. El script solo lee las fuentes; "
        "no modifica el cuestionario ni las explicaciones.", "",
    ])
    documents["LEEME.md"] = "\n".join(lines)
    out.mkdir(parents=True, exist_ok=True)
    for filename, content in documents.items():
        (out / filename).write_text(content, encoding="utf-8", newline="\n")
    return counts


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path, default=OUTPUT, help="Directorio de salida")
    args = parser.parse_args()
    for tema, (reviewed, total) in generate(args.out).items():
        print(f"t{tema}: {reviewed} / {total} revisadas")


if __name__ == "__main__":
    main()
