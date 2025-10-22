#!/usr/bin/env python3
"""
Helper script to perform batch find-replace translations
This helps translate large German text files to English more efficiently
"""

translations = [
    # Fact ID 2
    ("Weltkugel", "Globe"),
    ("Über 2.000 Sorten", "Over 2,000 Varieties"),
    ("Es gibt weltweit über 2.000 verschiedene Käsesorten. Mozzarella ist der meistgegessene Käse der Welt, während Gouda der beliebteste ist.", "There are over 2,000 different cheese varieties worldwide. Mozzarella is the most consumed cheese in the world, while Gouda is the most popular."),
    ("Kultur", "Culture"),
    ("Vielfalt der Käsesorten", "Variety of Cheese Types"),
    ("Die beliebtesten Käsesorten", "The Most Popular Cheese Types"),
    ("Top 6 Käsesorten", "Top 6 Cheese Varieties"),

    # Fact ID 3
    ("Blitz", "Lightning bolt"),
    ("Käse als Stromquelle", "Cheese as Power Source"),
    ("Wissenschaft", "Science"),

    # Fact ID 4
    ("Zahn", "Tooth"),
    ("Gut für die Zähne", "Good for Teeth"),

    # Fact ID 5
    ("Fabrik", "Factory"),
    ("Erste Käsefabrik", "First Cheese Factory"),
    ("Geschichte", "History"),

    # Fact ID 6
    ("Bank", "Bank"),
    ("Käse als Sicherheit", "Cheese as Collateral"),

    # Fact ID 7
    ("Uhr", "Clock"),
    ("Lange Reifung", "Long Aging"),
    ("Herstellung", "Production"),

    # Fact ID 8
    ("Griechische Flagge", "Greek flag"),
    ("Größte Käse-Liebhaber", "Biggest Cheese Lovers"),

    # Fact ID 9
    ("Elch", "Moose"),
    ("Luxus-Käse", "Luxury Cheese"),

    # Fact ID 10
    ("Polizeisirene", "Police siren"),
    ("Meistgestohlenes Lebensmittel", "Most Stolen Food"),

    # Fact ID 11
    ("Waage", "Scale"),
    ("Rekord-Käse", "Record Cheese"),

    # Fact ID 12
    ("Mikroskop", "Microscope"),
    ("Vier Hauptschritte", "Four Main Steps"),
]

def main():
    import sys
    if len(sys.argv) < 2:
        print("Usage: python translate-helper.py <file>")
        sys.exit(1)

    filename = sys.argv[1]
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()

    for german, english in translations:
        content = content.replace(german, english)

    with open(filename, 'w', encoding='utf-8') as f:
        f.write(content)

    print(f"Translated {len(translations)} terms in {filename}")

if __name__ == "__main__":
    main()
