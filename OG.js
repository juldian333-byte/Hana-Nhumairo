let h = "Harry Potter";
let l = ["Expelliarmus", "Expecto Patronum", "Stupefy"];

function proses(s, p) {
    if (p === "Harry") {
        console.log("Penyihir: " + p);
        // Duplikasi logika (Pelanggaran: DRY)
        console.log("Merapalkan mantra: " + s);
        if (s === "Expecto Patronum") {
            console.log("Keluar rusa jantan!");
        }
    } else {
        console.log("Penyihir tidak dikenal");
    }
}

proses(l[1], "Harry");
