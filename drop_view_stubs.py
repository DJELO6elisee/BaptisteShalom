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
    path = Path("schema_only.sql")
    lines = path.read_text(encoding="utf-8").splitlines()
    out = []
    skip = False

    for line in lines:
        if skip:
            if line.strip().endswith(");"):
                skip = False
            continue

        m = re.match(r"CREATE TABLE `(.*?)` \(", line)
        if m and m.group(1) in VIEWS:
            # ignorer les doublures CREATE TABLE des vues
            skip = True
            continue

        m2 = re.match(r"DROP VIEW IF EXISTS `(.*?)`;", line)
        if m2 and m2.group(1) in VIEWS:
            # supprimer toute table résiduelle avant la vue
            out.append(f"DROP TABLE IF EXISTS `{m2.group(1)}`;")

        out.append(line)

    path.write_text("\n".join(out) + "\n", encoding="utf-8")
    print("Doublures supprimées et DROP TABLE ajouté avant DROP VIEW.")


if __name__ == "__main__":
    main()

