# Kullanım: uv run --with pymupdf python tools/build-hazir-pdf.py
# assets/pdf/5E_CharacterSheet_Fillable.pdf şablonundan Başlangıç Kiti'nin
# 4 hazır 1. seviye D&D 5e karakter PDF'ini üretir.
from pathlib import Path
import pymupdf

SABLON = Path("assets/pdf/5E_CharacterSheet_Fillable.pdf")
CIKTI_KLASOR = Path("assets/pdf")

ST_BOX = {
    "STR": ("ST Strength", "Check Box 11"),
    "DEX": ("ST Dexterity", "Check Box 18"),
    "CON": ("ST Constitution", "Check Box 19"),
    "INT": ("ST Intelligence", "Check Box 20"),
    "WIS": ("ST Wisdom", "Check Box 21"),
    "CHA": ("ST Charisma", "Check Box 22"),
}

SKILLS = [
    ("Acrobatics", "DEX", "Acrobatics", "Check Box 23"),
    ("Animal Handling", "WIS", "Animal", "Check Box 24"),
    ("Arcana", "INT", "Arcana", "Check Box 25"),
    ("Athletics", "STR", "Athletics", "Check Box 26"),
    ("Deception", "CHA", "Deception ", "Check Box 27"),
    ("History", "INT", "History ", "Check Box 28"),
    ("Insight", "WIS", "Insight", "Check Box 29"),
    ("Intimidation", "CHA", "Intimidation", "Check Box 30"),
    ("Investigation", "INT", "Investigation ", "Check Box 31"),
    ("Medicine", "WIS", "Medicine", "Check Box 32"),
    ("Nature", "INT", "Nature", "Check Box 33"),
    ("Perception", "WIS", "Perception ", "Check Box 34"),
    ("Performance", "CHA", "Performance", "Check Box 35"),
    ("Persuasion", "CHA", "Persuasion", "Check Box 36"),
    ("Religion", "INT", "Religion", "Check Box 37"),
    ("Sleight of Hand", "DEX", "SleightofHand", "Check Box 38"),
    ("Stealth", "DEX", "Stealth ", "Check Box 39"),
    ("Survival", "WIS", "Survival", "Check Box 40"),
]


def mod(v: int) -> int:
    return (v - 10) // 2


def fmt(n: int) -> str:
    return f"+{n}" if n >= 0 else str(n)


KARAKTERLER = [
    {
        "id": "savasci",
        "ad": "Boran (Savasci)",
        "sinif": "Fighter 1 (Savasci)",
        "irk": "Human (Insan)",
        "gecmis": "Soldier (Asker)",
        "egilim": "Lawful Good",
        "stats": {"STR": 16, "DEX": 14, "CON": 15, "INT": 9, "WIS": 13, "CHA": 11},
        "st": ["STR", "CON"],
        "skills": ["Athletics", "Intimidation", "Perception", "Survival"],
        "ac": "18",
        "hp": "12",
        "hd": "1d10",
        "speed": "9 m (30 ft)",
        "wpns": [
            ("Longsword", "+5", "1d8+5 kes."),
            ("Javelin", "+5", "1d6+3 del."),
            ("Handaxe", "+5", "1d6+3 kes."),
        ],
        "atk_note": "Duello Dovus Stili: Tek elle tutulan yakin dovus silahinda +2 hasar (Longsword hasarina eklendi).",
        "features": (
            "- Fighting Style: Dueling (+2 tek el hasari)\n"
            "- Second Wind (Ikinci Nefes): Ek eylemle 1d10+1 CP iyiles (kisa/uzun dinlenmede yenilenir).\n"
            "- Tum zirhlar, kalkanlar, basit ve askeri silahlar."
        ),
        "equipment": "Chain Mail (Zincir Zirh, ZS 16)\nShield (Kalkan, +2 ZS)\nLongsword, 4x Javelin\nExplorer's Pack, 10 GP",
        "prof": "Zirh: Tum zirhlar ve kalkanlar\nSilah: Basit ve askeri silahlar\nDiller: Ortak Dil, Cucce",
        "gp": "10",
    },
    {
        "id": "rahip",
        "ad": "Torin (Rahip)",
        "sinif": "Cleric 1 (Rahip - Yasam)",
        "irk": "Hill Dwarf (Tepe Cucesi)",
        "gecmis": "Acolyte (Rahip Ciragi)",
        "egilim": "Neutral Good",
        "stats": {"STR": 14, "DEX": 10, "CON": 15, "INT": 8, "WIS": 16, "CHA": 12},
        "st": ["WIS", "CHA"],
        "skills": ["Insight", "Medicine", "Persuasion", "Religion"],
        "ac": "18",
        "hp": "11",
        "hd": "1d8",
        "speed": "7.5 m (25 ft)",
        "wpns": [
            ("Mace (Topuz)", "+4", "1d6+2 ezi."),
            ("Sacred Flame", "ZD 13", "1d8 isik"),
            ("Guiding Bolt", "+5", "4d6 isik"),
        ],
        "atk_note": "Buyu Saldirisi: +5 | Buyu Kurtarma ZD: 13 (Bilgelik). Yasam Alani iyilestirmeleri +3 ekstra CP verir.",
        "features": (
            "- Divine Domain: Life (Yasam Alani)\n"
            "- Disciple of Life: 1. seviye+ iyilestirme buyuleri 2+seviye ekstra CP verir (Cure Wounds = 1d8+6).\n"
            "- Dwarven Resilience: Zehre karsi avantaj ve direnc.\n"
            "- Darkvision: 18 m (60 ft)."
        ),
        "equipment": "Chain Mail (Zincir Zirh, ZS 16)\nShield (Kalkan, +2 ZS)\nMace, Holy Symbol\nPriest's Pack, 15 GP",
        "prof": "Zirh: Hafif, orta, agir zirh ve kalkan\nSilah: Basit silahlar\nDiller: Ortak Dil, Cucce, Gokseldil",
        "gp": "15",
        "spell": {
            "cls": "Cleric (Rahip)",
            "abil": "WIS (Bilgelik)",
            "dc": "13",
            "atk": "+5",
            "slots1": "2",
            "cantrips": ["Sacred Flame (Kutsal Alev)", "Light (Isik)", "Guidance (Rehberlik)"],
            "lvl1": ["Cure Wounds (Yara Iyilestir)", "Bless (Kutsama)", "Guiding Bolt (Kilavuz Isin)", "Shield of Faith"],
        },
    },
    {
        "id": "buyucu",
        "ad": "Elara (Buyucu)",
        "sinif": "Wizard 1 (Buyucu)",
        "irk": "High Elf (Yuksek Elf)",
        "gecmis": "Sage (Bilgin)",
        "egilim": "Chaotic Good",
        "stats": {"STR": 8, "DEX": 16, "CON": 13, "INT": 16, "WIS": 12, "CHA": 10},
        "st": ["INT", "WIS"],
        "skills": ["Arcana", "History", "Insight", "Investigation", "Perception"],
        "ac": "13",
        "hp": "7",
        "hd": "1d6",
        "speed": "9 m (30 ft)",
        "wpns": [
            ("Fire Bolt", "+5", "1d10 ates"),
            ("Magic Missile", "Oto", "3x(1d4+1)"),
            ("Dagger", "+5", "1d4+3 del."),
        ],
        "atk_note": "Buyu Saldirisi: +5 | Buyu Kurtarma ZD: 13 (Zeka). Mage Armor ile ZS 16 olur.",
        "features": (
            "- Arcane Recovery (Gizemli Yenilenme): Kisa dinlenmede 1 adet 1. seviye buyu yuvasi geri kazan.\n"
            "- Fey Ancestry: Buyulenmeye karsi avantaj, buyuyle uyutulamaz.\n"
            "- Darkvision: 18 m (60 ft)."
        ),
        "equipment": "Quarterstaff, Dagger\nSpellbook (Buyu Kitabi)\nArcane Focus (Kristal)\nScholar's Pack, 10 GP",
        "prof": "Silah: Hancer, dart, sapan, asa, hafif arbalet\nDiller: Ortak Dil, Elfce, Ejderce, Kadim Dil",
        "gp": "10",
        "spell": {
            "cls": "Wizard (Buyucu)",
            "abil": "INT (Zeka)",
            "dc": "13",
            "atk": "+5",
            "slots1": "2",
            "cantrips": ["Fire Bolt (Ates Oku)", "Mage Hand (Buyucu Eli)", "Light (Isik)", "Prestidigitation"],
            "lvl1": ["Magic Missile (Buyulu Ok)", "Mage Armor (Buyucu Zirhi)", "Shield (Kalkan)", "Sleep (Uyku)"],
        },
    },
    {
        "id": "duzenbaz",
        "ad": "Mira (Duzenbaz)",
        "sinif": "Rogue 1 (Duzenbaz)",
        "irk": "Lightfoot Halfling",
        "gecmis": "Urchin (Sokak Cocugu)",
        "egilim": "Chaotic Neutral",
        "stats": {"STR": 8, "DEX": 17, "CON": 14, "INT": 12, "WIS": 10, "CHA": 14},
        "st": ["DEX", "INT"],
        "skills": ["Acrobatics", "Deception", "Investigation", "Perception", "Sleight of Hand", "Stealth"],
        "ac": "14",
        "hp": "10",
        "hd": "1d8",
        "speed": "7.5 m (25 ft)",
        "wpns": [
            ("Shortsword", "+5", "1d6+3 del."),
            ("Shortbow", "+5", "1d6+3 del."),
            ("Dagger", "+5", "1d4+3 del."),
        ],
        "atk_note": "Sneak Attack (Sinsi Saldiri): Avantajin varsa veya hedefin 1.5 m yakininda muttefikin varsa turda bir +1d6 ekstra hasar.",
        "features": (
            "- Sneak Attack (+1d6 ek hasar)\n"
            "- Expertise: Stealth ve Thieves' Tools (+2 ekstra uzmanlik)\n"
            "- Lucky (Bucukluk Sansi): d20'de 1 gelirse tekrar at.\n"
            "- Thieves' Cant (Hirsiz Argosu)."
        ),
        "equipment": "Leather Armor (Deri Zirh, ZS 11+CEV)\nShortsword, Shortbow (20 ok), 2x Dagger\nThieves' Tools, Burglar's Pack, 10 GP",
        "prof": "Zirh: Hafif zirh\nSilah: Basit silahlar, kisa kilic, ince kilic, uzun kilic\nAlet: Hirsiz Aletleri | Diller: Ortak Dil, Bucuklukca",
        "gp": "10",
    },
]


def uret(k: dict) -> Path:
    doc = pymupdf.open(SABLON)
    pb = 2
    s = k["stats"]
    vals = {
        "CharacterName": k["ad"],
        "CharacterName 2": k["ad"],
        "ClassLevel": k["sinif"],
        "Race ": k["irk"],
        "Background": k["gecmis"],
        "Alignment": k["egilim"],
        "XP": "0",
        "ProfBonus": fmt(pb),
        "AC": k["ac"],
        "Initiative": fmt(mod(s["DEX"])),
        "Speed": k["speed"],
        "HPMax": k["hp"],
        "HPCurrent": k["hp"],
        "HDTotal": "1",
        "HD": k["hd"],
        "STR": str(s["STR"]),
        "STRmod": fmt(mod(s["STR"])),
        "DEX": str(s["DEX"]),
        "DEXmod ": fmt(mod(s["DEX"])),
        "CON": str(s["CON"]),
        "CONmod": fmt(mod(s["CON"])),
        "INT": str(s["INT"]),
        "INTmod": fmt(mod(s["INT"])),
        "WIS": str(s["WIS"]),
        "WISmod": fmt(mod(s["WIS"])),
        "CHA": str(s["CHA"]),
        "CHamod": fmt(mod(s["CHA"])),
        "AttacksSpellcasting": k["atk_note"],
        "Features and Traits": k["features"],
        "Equipment": k["equipment"],
        "ProficienciesLang": k["prof"],
        "GP": k["gp"],
    }

    checks = set()
    for stat, (field, box) in ST_BOX.items():
        usta = stat in k["st"]
        vals[field] = fmt(mod(s[stat]) + (pb if usta else 0))
        if usta:
            checks.add(box)

    for ad, stat, field, box in SKILLS:
        usta = ad in k["skills"]
        vals[field] = fmt(mod(s[stat]) + (pb if usta else 0))
        if usta:
            checks.add(box)

    vals["Passive"] = str(10 + mod(s["WIS"]) + (pb if "Perception" in k["skills"] else 0))

    wpn_map = [
        ("Wpn Name", "Wpn1 AtkBonus", "Wpn1 Damage"),
        ("Wpn Name 2", "Wpn2 AtkBonus ", "Wpn2 Damage "),
        ("Wpn Name 3", "Wpn3 AtkBonus  ", "Wpn3 Damage "),
    ]
    for i, w in enumerate(k["wpns"][:3]):
        vals[wpn_map[i][0]], vals[wpn_map[i][1]], vals[wpn_map[i][2]] = w

    if "spell" in k:
        sp = k["spell"]
        vals["Spellcasting Class 2"] = sp["cls"]
        vals["SpellcastingAbility 2"] = sp["abil"]
        vals["SpellSaveDC  2"] = sp["dc"]
        vals["SpellAtkBonus 2"] = sp["atk"]
        vals["SlotsTotal 19"] = sp["slots1"]
        vals["SlotsRemaining 19"] = "0"
        cantrip_fields = ["Spells 1014", "Spells 1016", "Spells 1017", "Spells 1018", "Spells 1019", "Spells 1020", "Spells 1021", "Spells 1022"]
        for i, c in enumerate(sp["cantrips"][:len(cantrip_fields)]):
            vals[cantrip_fields[i]] = c
        lvl1_fields = ["Spells 1015", "Spells 1023", "Spells 1024", "Spells 1025", "Spells 1026", "Spells 1027"]
        for i, c in enumerate(sp["lvl1"][:len(lvl1_fields)]):
            vals[lvl1_fields[i]] = c

    for page in doc:
        for w in page.widgets():
            name = w.field_name
            if name in checks and w.field_type_string == "CheckBox":
                w.field_value = True
                w.update()
            elif name in vals and w.field_type_string == "Text":
                w.field_value = vals[name]
                w.update()

    out = CIKTI_KLASOR / f"hazir-{k['id']}.pdf"
    doc.save(out, deflate=True)
    doc.close()
    return out


if __name__ == "__main__":
    for k in KARAKTERLER:
        p = uret(k)
        print(f"Üretildi: {p} ({p.stat().st_size} byte)")
