import { SelectMenu, Beranda, FavPage, SearchNav, AboutPage, favlist, DropdownMenu } from "./navigation.js";
import { searchMakanan, search, SearchBtn, ListMakanan, NoneLabel, filter, provinsidrpdwn, PilihanFilter } from "./search.js"
import { simpanfav, favlists } from "./favorite.js"

import { ambilkulinerid } from "../Backend/api.js";

export const BerandaCards = document.querySelector(".beranda-deskrip");

export function buatCard(d) {
    const template = document.getElementById("template_makanan");
    const clone = template.content.cloneNode(true);

    const card = clone.querySelector(".deskrip-div-btn");

    card.id = d.id;

    clone.querySelector(".gmbrmakanan").style.backgroundImage =
        `url('${d.image_url}')`;

    clone.querySelector(".daerahh").textContent = " " + d.daerah;
    clone.querySelector(".h3_nama").textContent = d.nama;
    clone.querySelector(".p_dsk").textContent = d.deskripsi_singkat;

    return clone;
}

export async function rand(id) {
    const data = await ambilkulinerid(id);
    return data;
}

export async function randomimage() {
    BerandaCards.querySelectorAll(".deskrip-div-btn")
        .forEach(card => card.remove());

    try {
        const ids = new Set();

        while (ids.size < 3) {
            ids.add(Math.floor(Math.random() * 51) + 1);
        }

        const hasil = await Promise.all(
            [...ids].map(id => rand(id))
        );

        hasil.forEach(d => {
            if (d) BerandaCards.appendChild(buatCard(d));
        });

    } catch (error) {
        console.error("Random kuliner gagal:", error);
    }
}