class SaldoTidakCukupError extends Error {
    constructor(message) {
        super(message);
        this.name = "SaldoTidakCukupError";
    }
}

function prosesPenarikan(npm, kelas, saldo, nominalTarik) {
    try {
        // Validasi input
        if (
            typeof saldo !== "number" ||
            typeof nominalTarik !== "number" ||
            nominalTarik <= 0
        ) {
            throw new Error("Nominal penarikan harus berupa angka positif!");
        }

        // Cek kecukupan saldo
        if (nominalTarik > saldo) {
            throw new SaldoTidakCukupError(
                "Saldo tidak mencukupi untuk penarikan!"
            );
        }

        const sisaSaldo = saldo - nominalTarik;

        console.log(
            `[Kelas ${kelas} - ${npm}] Penarikan Rp ${nominalTarik} berhasil! Sisa saldo: Rp ${sisaSaldo}`
        );

    } catch (error) {
        if (error instanceof SaldoTidakCukupError) {
            console.log(
                `[Kelas ${kelas} - ${npm}] [CUSTOM ERROR] SaldoTidakCukupError: ${error.message}`
            );
        } else {
            console.log(
                `[Kelas ${kelas} - ${npm}] [VALIDASI GAGAL] ${error.message}`
            );
        }
    }
}

// Uji coba eksekusi
prosesPenarikan("NPM_ANDA", "A", 500000, 0);
prosesPenarikan("NPM_ANDA", "A", 500000, 750000);
prosesPenarikan("NPM_ANDA", "A", 500000, 200000);