"""La demo de la web (web/assets/demo-questions.js) coincide letra a letra con el banco oficial."""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[3]
SCRIPT = REPO / "tool" / "web" / "demo_questions.py"
DEMO_JS = REPO / "web" / "assets" / "demo-questions.js"
BANK = REPO / "app" / "assets" / "content" / "armas" / "GC-2020-11" / "questions.json"


def test_generated_file_is_up_to_date():
    result = subprocess.run([sys.executable, str(SCRIPT), "--check"], capture_output=True, text=True, encoding="utf-8")
    assert result.returncode == 0, result.stderr


def test_demo_questions_are_the_official_ones():
    text = DEMO_JS.read_text(encoding="utf-8")
    demo = json.loads(text[text.index("{"):text.rindex("}") + 1])
    bank = {q["id"]: q for q in json.loads(BANK.read_text(encoding="utf-8"))}
    assert [q["id"] for q in demo["questions"]] == ["t1-001", "t4-004", "t3-016"]
    for q in demo["questions"]:
        official = bank[q["id"]]
        assert q["stem"] == official["stem"]
        assert q["options"] == official["options"]
        assert q["answer"] == official["answer"]
        assert q["explanation"] == official["explanation"]["es"]
        assert q["article"] == official["article"]
