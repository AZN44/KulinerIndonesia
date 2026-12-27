const API_URL = "/api";

export async function ambilKuliner(
    nama = "",
    provinsi = "",
    limit = 999,
    offset = 0
) {
    const params = new URLSearchParams();

    if (nama) params.append("nama", nama);
    if (provinsi) params.append("provinsi", provinsi);

    params.append("limit", limit);
    params.append("offset", offset);

    const response = await fetch(
        `${API_URL}/kuliner?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error("Gagal mengambil data kuliner");
    }

    return await response.json();
}

export async function ambilkulinerid(id) {
    const params = new URLSearchParams({
        id: String(id)
    });

    const response = await fetch(
        `${API_URL}/kuliner?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error("Gagal mengambil data kuliner dari ID");
    }

    return await response.json();
}

export async function favorits(ids) {
    if (!ids || ids.length === 0) {
        return [];
    }

    const params = new URLSearchParams({
        ids: ids.join(",")
    });

    const response = await fetch(
        `${API_URL}/kuliner?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error("Gagal mengambil data favorit");
    }

    return await response.json();
}
