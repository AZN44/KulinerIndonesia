import { SelectMenu, Beranda, FavPage, SearchNav, AboutPage, favlist } from "./navigation.js";
import { api_key, SupabaseUrl } from "./supabase.js"
import { searchMakanan, search, SearchBtn, ListMakanan } from "./search.js"
import { ambildatabtn, BtnBackPJ, ImgPenjelasan, KotakPenjelasan, ParagrafPenjelasan, makananSekarang, lisens, TextTopFav, sleep } from "./penjelasan.js"


export const BottomItem = document.querySelectorAll(".bottom-item");

export const totalfav = document.querySelector(".totalfav")

export let favlists = JSON.parse(localStorage.getItem("favlist")) || [];


export async function simpanfav() {
    favlist.innerHTML = "";

    if (favlists.length === 0) {
        favlist.innerHTML = "<p>Tidak ada makanan favorit.</p>";
        return;
    }

    let favtotal = favlists.length;

    const ids = favlists.join(",");

    let url = `https://pnplibrcrxgpguxpufmz.supabase.co/rest/v1/kuliner?select=*&id=in.(${ids})`;
    const respon = await fetch(url, {
        headers: {
            "apikey": api_key
        }
    });


    const data = await respon.json();

    console.log(data, "fav");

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
                <img class="makanan mk mkk" src="${d.image_url}"/>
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
        totalfav.textContent = `Total Makanan Yang Tersimpan (${favtotal})`




    });


}


