from pathlib import Path


def main():
    src = Path("isegroup_gestionscolaire.sql")
    dst = Path("schema_only.sql")

    skip_insert = False

    with src.open("r", encoding="utf-8") as fin, dst.open(
        "w", encoding="utf-8"
    ) as fout:
        for line in fin:
            stripped = line.lstrip()

            # Début d'un bloc INSERT : on ignore la ligne INSERT et les lignes suivantes
            if not skip_insert and stripped.upper().startswith("INSERT INTO"):
                skip_insert = True
                continue

            # Tant que nous sommes dans un bloc INSERT, ignorer jusqu'au prochain ';'
            if skip_insert:
                if line.rstrip().endswith(";"):
                    skip_insert = False
                continue

            # Ligne normale : on la garde
            fout.write(line)

    print("schema_only.sql généré (structure uniquement).")


if __name__ == "__main__":
    main()


