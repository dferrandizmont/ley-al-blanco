"""Cobertura completa y fidelidad de los listados para revisión humana."""
from __future__ import annotations

import json
import re
import sys
from collections import Counter
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
import review_lists as review  # noqa: E402


def test_all_423_questions_appear_once_and_documents_are_current(tmp_path):
    counts = review.generate(tmp_path)
    assert {tema: total for tema, (_, total) in counts.items()} == {
        1: 68, 2: 67, 3: 66, 4: 70, 5: 66, 6: 64, 7: 22,
    }
    questions = json.loads(review.QUESTIONS.read_text(encoding="utf-8"))
    ids = []
    for tema in review.TEMAS:
        text = (tmp_path / f"t{tema}.md").read_text(encoding="utf-8")
        topic_ids = re.findall(r"^### (t\d-\d{3})$", text, re.MULTILINE)
        assert len(topic_ids) == counts[tema][1]
        assert all(qid.startswith(f"t{tema}-") for qid in topic_ids)
        ids.extend(topic_ids)
        # Cada opción y enunciado se conserva y solo la respuesta oficial se marca.
        for question in (q for q in questions if q["tema"] == tema):
            block = text.split(f"### {question['id']}\n", 1)[1].split("\n### ", 1)[0]
            assert f"\n{question['stem']}\n" in block
            assert block.count(" (oficial)") == 1
            for index, option in enumerate(question["options"]):
                suffix = " (oficial)" if index == question["answer"] else ""
                assert f"- {chr(65 + index)}. {option}{suffix}\n" in block
    assert len(ids) == 423
    assert Counter(ids) == Counter({question["id"]: 1 for question in questions})
    assert len(list(tmp_path.glob("*.md"))) == 8
    for generated in tmp_path.glob("*.md"):
        assert generated.read_bytes() == (review.OUTPUT / generated.name).read_bytes()


@pytest.mark.parametrize("reviewed", [False, True])
def test_join_uses_explanation_ids_and_human_review_state(tmp_path, monkeypatch, reviewed):
    questions = json.loads(review.QUESTIONS.read_text(encoding="utf-8"))
    explanation_dir = tmp_path / "explanations"
    explanation_dir.mkdir()
    for tema in review.TEMAS:
        entries = json.loads((review.EXPLANATIONS / f"t{tema}.json").read_text(encoding="utf-8"))
        for entry in entries:
            entry["reviewed"] = False
        if tema == 1:
            entries[0].update(
                explanation="Texto propio para comprobar la unión por id.",
                article=None, reviewed=reviewed, flags=["sin_articulo"],
                notice="Aviso de prueba.",
            )
        (explanation_dir / f"t{tema}.json").write_text(
            json.dumps(list(reversed(entries))), encoding="utf-8"
        )
    # El banco puede ir por detrás de las explicaciones y tener cuatro opciones.
    questions[0].update(options=["Uno", "Dos", "Tres", "Cuatro"], answer=3,
                        flags=["discrepancia_norma"], reviewed=not reviewed)
    question_file = tmp_path / "questions.json"
    question_file.write_text(json.dumps(questions), encoding="utf-8")
    monkeypatch.setattr(review, "QUESTIONS", question_file)
    monkeypatch.setattr(review, "EXPLANATIONS", explanation_dir)
    out = tmp_path / "lists"
    counts = review.generate(out)
    block = (out / "t1.md").read_text(encoding="utf-8").split("### t1-002", 1)[0]
    assert f"- [{'x' if reviewed else ' '}] Revisada" in block
    assert "Texto propio para comprobar la unión por id." in block
    assert "- D. Cuatro (oficial)" in block
    assert "**Artículo:** sin artículo" in block
    assert "**Flags:** discrepancia_norma, sin_articulo" in block
    assert "Aviso de prueba." in block
    assert counts[1] == (int(reviewed), 68)
    assert f"| [Tema 1](t1.md) | {int(reviewed)} | 68 |" in (
        out / "LEEME.md"
    ).read_text(encoding="utf-8")
