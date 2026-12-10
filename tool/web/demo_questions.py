#!/usr/bin/env python3
"""Genera web/assets/demo-questions.js, los datos de la demo «Prueba una pregunta» de la portada.

El banco oficial (app/assets/content/armas/<edición>/questions.json) es la única fuente de las preguntas: no se
copian a mano a web/content/es.json ni a la plantilla. La CSP de la web (`connect-src 'none'`) impide cargar un
JSON con fetch, así que los datos van en un fichero JS propio, generado con este script.

  python tool/web/demo_questions.py           # escribe web/assets/demo-questions.js
  python tool/web/demo_questions.py --check   # falla si el fichero no coincide letra a letra con el banco

Los identificadores, en orden, salen de `demo.questions` de web/content/es.json; la edición y la fecha de consulta
(`demo.edition`, `demo.retrieved`) deben coincidir con el manifest.json del banco.
"""
import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
CONTENT = ROOT / "web" / "content" / "es.json"
OUT = ROOT / "web" / "assets" / "demo-questions.js"
FIELDS = ("id", "tema", "stem", "options", "answer", "explanation", "article")
HEADER = ("/* Generado por tool/web/demo_questions.py desde app/assets/content/armas/{edition}/questions.json.\n"
          "   No se edita a mano: python tool/web/demo_questions.py (y --check para comprobarlo). */\n")


def build():
    demo = json.loads(CONTENT.read_text(encoding="utf-8"))["demo"]
    folder = ROOT / "app" / "assets" / "content" / "armas" / demo["edition"]
    manifest = json.loads((folder / "manifest.json").read_text(encoding="utf-8"))
    if manifest["edition"] != demo["edition"] or manifest["retrieved"] != demo["retrieved"]:
        raise SystemExit(f"es.json demo.edition/retrieved ({demo['edition']}, {demo['retrieved']}) no coinciden "
                         f"con manifest.json ({manifest['edition']}, {manifest['retrieved']})")
    bank = {q["id"]: q for q in json.loads((folder / "questions.json").read_text(encoding="utf-8"))}
    questions = []
    for qid in demo["questions"]:
        if qid not in bank:
            raise SystemExit(f"{qid}: no está en questions.json")
        q = bank[qid]
        questions.append({"id": q["id"], "tema": q["tema"], "stem": q["stem"], "options": q["options"],
                          "answer": q["answer"], "explanation": q["explanation"]["es"], "article": q["article"]})
    data = {"edition": demo["edition"], "retrieved": demo["retrieved"], "questions": questions}
    return HEADER.format(edition=demo["edition"]) + "window.LAB_DEMO=" + json.dumps(data, ensure_ascii=False, indent=1) + ";\n"


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    text = build()
    if args.check:
        current = OUT.read_text(encoding="utf-8") if OUT.is_file() else None
        if current != text:
            print(f"{OUT.relative_to(ROOT)}: no coincide con questions.json; ejecuta python tool/web/demo_questions.py",
                  file=sys.stderr)
            return 1
        print("OK")
        return 0
    OUT.write_text(text, encoding="utf-8", newline="\n")
    print(f"{OUT.relative_to(ROOT)}: {len(text.splitlines())} líneas")
    return 0


if __name__ == "__main__":
    sys.exit(main())
