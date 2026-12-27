import { SelectMenu, Beranda, FavPage, SearchNav, AboutPage, favlist, DropdownMenu } from "./navigation.js";
import { searchMakanan, search, SearchBtn, ListMakanan, NoneLabel, TopItemBN, filter, provinsidrpdwn, PilihanFilter } from "./search.js"
import { simpanfav, favlists } from "./favorite.js"

import { api_key, SupabaseUrl } from "./supabase.js"

import { rand, randomimage, BerandaCards, buatCard } from "./homepages.js"

export const KotakPenjelasan = document.querySelectorAll(".penjelasan")
export const ImgPenjelasan = document.querySelector(".img_pj")
export const NamaMakananPJ = document.querySelector(".nmakanan_h2")
export const AsalKota = document.querySelector(".kota_pj")
export const DesSingkat = document.querySelector(".deskripsi-singkat")
export const LabelKalori = document.querySelector(".kaloris")
export const ParagrafPenjelasan = document.querySelector(".p_penjelasan")
export const BtnBackPJ = document.querySelector(".btnpj")
export let makananSekarang = null;
export const lisens = document.querySelector(".lisenst")
export const TextTopFav = document.querySelector(".mknfav")

export function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms))
};

export async function ambildatabtn(id) {
    let url = `https://pnplibrcrxgpguxpufmz.supabase.co/rest/v1/kuliner?select=*&id=eq.${id}`;
    const respon = await fetch(url, {
        headers: {
            "apikey": api_key
        }
    });

    makananSekarang = id;

    const data = await respon.json();

    console.log(data);

    data.forEach((d) => {
        ImgPenjelasan.src = d.image_url;
        NamaMakananPJ.textContent = d.nama;
        AsalKota.textContent = d.daerah;
        LabelKalori.textContent = "Kalori : " + d.kalori_kcal;
        const des = d.deskripsi
            .split(/\n\s*\n/)
            .map((teks) => teks.trim())
            .filter(Boolean);
        ParagrafPenjelasan.replaceChildren(...des.map((teks) => {
            const p = document.createElement("p");
            p.textContent = teks;
            return p;
        }));
        DesSingkat.textContent = d.deskripsi_singkat;
        lisens.href = d.image_url;

        const ts = d.cara_masak
            .split(/(?=\d+\)\s)/)
            .filter(item => item.trim() !== "");

        const tss = d.bahan;

        const resep = document.querySelector(".resep").replaceChildren(
            ...ts.map(item => {
                const li = document.createElement("p");
                const number = item
                    .match(/^\d+\)/)
                    .map(n => n.replace(/\)/g, ""));
                const p_num = document.createElement("div");
                const top = document.createElement("div");
                top.className = "div_resep";

                p_num.textContent = number;

                li.className = "p_resep";
                li.classList.add("p_resep");
                li.textContent = item.replace(/^\d+\)\s*/, "").trim();

                top.appendChild(p_num);
                top.appendChild(li);

                return top;
            })
        );

        const list_bahan = document.querySelector(".list_bahan").replaceChildren(
            ...tss.map(item => {
                const top = document.createElement("div");
                const li = document.createElement("p");
                const p_num = document.createElement("span");

                top.className = "div_bahan";

                p_num.textContent = "•";
                li.className = "p_bahan";
                li.classList.add("p_bahan");
                li.textContent = item.replace(/^Bahan\s*\(\d+\s*porsi\):\s*/i, "");
                top.appendChild(p_num);
                top.appendChild(li);
                return top;
            })
        );
    });

    console.log(data);
    console.log(data.cara_masak);



    const disukai = favlists.includes(Number(id));

    const penjelasanBtnFav = document.querySelector(".penjelasan .btnfav");
    if (penjelasanBtnFav) {
        penjelasanBtnFav.classList.toggle("terlist", disukai);
        penjelasanBtnFav.classList.toggle("fa-solid", disukai);
        penjelasanBtnFav.classList.toggle("fa-regular", !disukai);
    }

    KotakPenjelasan.forEach((p) => {
        p.style = "display: none;"
    });


    await sleep(1000)

    KotakPenjelasan.forEach((p) => {
        p.style = "display: flex;"
    });
    TextTopFav.style = "display: none;"
    favlist.style = "display: none;"
}