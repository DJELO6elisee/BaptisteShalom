from pathlib import Path
import re


VIEWS = {
    "installment_summary",
    "v_payment_result",
    "v_process_inscription_payment",
    "v_process_versement_payment",
    "v_student_payment_calculated",
    "v_student_payment_info",
}


def main():
    p = Path("schema_only.sql")
    lines = p.read_text(encoding="utf-8").splitlines()
    out = []

    for line in lines:
        m = re.match(r"DROP TABLE IF EXISTS `(.*?)`;?", line)
        if m and m.group(1) in VIEWS:
            line = f"DROP VIEW IF EXISTS `{m.group(1)}`;"

        # supprime les résidus du DEFINER type @`localhost`
        line = re.sub(r"@`[^`]+`", "", line)

        out.append(line)

    p.write_text("\n".join(out) + "\n", encoding="utf-8")
    print("Vues nettoyées (DROP VIEW + suppression des @`host`).")


if __name__ == "__main__":
    main()


