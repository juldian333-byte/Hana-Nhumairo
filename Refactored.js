const HERO_NAME = "Harry Potter";
const SPELLS = ["Expelliarmus", "Expecto Patronum", "Stupefy"];

function isMainCharacter(name) {
    return name === "Harry";
}

function getSpellEffect(spellName) {
    if (spellName === "Expecto Patronum") {
        return "Keluar rusa jantan!";
    }
    return "Mantra berhasil dirapalkan!";
}

function castSpell(spellName, wizardName) {
    if (!isMainCharacter(wizardName)) {
        console.log("Penyihir tidak dikenal");
        return;
    }

    console.log(`Penyihir: ${wizardName}`);
    console.log(`Aksi: ${getSpellEffect(spellName)}`);
}

castSpell(SPELLS[1], "Harry");
