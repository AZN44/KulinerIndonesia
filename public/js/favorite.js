import { SelectMenu, Beranda, FavPage, SearchNav, AboutPage, favlist } from "./navigation.js";
import { searchMakanan, search, SearchBtn, ListMakanan } from "./search.js"
import { ambildatabtn, BtnBackPJ, ImgPenjelasan, KotakPenjelasan, ParagrafPenjelasan, makananSekarang, lisens, TextTopFav, sleep } from "./penjelasan.js"

import { favorits } from "../Backend/api.js"

export const BottomItem = document.querySelectorAll(".bottom-item");

export const totalfav = document.querySelector(".totalfav")

export let favlists = JSON.parse(localStorage.getItem("favlist")) || [];


export async function simpanfav() {
    favlist.innerHTML = "";

    if (favlists.length === 0) {
        favlist.innerHTML = "<p>Tidak ada makanan favorit.</p>";
        totalfav.textContent = "0 Makanan";
        return;
    }

    try {
        const data = await favorits(favlists);

        console.log(data, "fav");

        totalfav.textContent = `(${favlists.length}) Makanan`;

        data.forEach((d) => {
            const div = document.createElement("div");
            const divtop = document.createElement("div");
            const btmfav = document.querySelectorAll("bottomfav")

            div.classList.add("makanan");
            div.classList.add("makanan-fav");
            div.setAttribute("role", "button");
            div.className = "item_div_button idb-fav";
            div.id = d.id;

            div.innerHTML = `
            <div class="top_item fav-ti">
                <img class="makanan mk mkk" src="${d.image_url}" loading="lazy" decoding="async" width="400" height="150"/>
            </div>
            <div class="bottom-item fav-bi">
                <p class="fa-solid fa-location-dot dhr"> ${d.daerah}</p>
                <h3 class="">${d.nama}</h3>
                <p class="p_dsk">${d.deskripsi_singkat}</p>
                <a class="lisens" href="${d.image_url}" target="_blank" rel="noopener noreferrer">Sumber Gambar</a>
            </div>
        `;

            div.style.backgroundColor = 'white';
            favlist.appendChild(div);


            const idb = document.querySelectorAll(".idb-fav")

            idb.forEach((i, index) => {
                i.style.backgroundColor = index % 2 === 0 ? "#E7F0F5" : "#FFFFFF";
            })


        });
    } catch (error) {
        console.error(error);
    }


    


}
