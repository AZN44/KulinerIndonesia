import { simpanfav } from "./favorite.js"
import { api_key, SupabaseUrl } from "./supabase.js"

export const search = document.getElementById("search");
export const SearchBtn = document.getElementById("search_button");
export const ListMakanan = document.getElementById("list_makanan");
export const NoneLabel = document.querySelector(".none_item")
export const TopItemBN = document.querySelectorAll(".top-item")
export const PilihanFilter = document.querySelector(".pilihan")
export const list_coba = document.querySelector(".list-coba")
export const coba1 = document.querySelector(".coba1")
export const coba2 = document.querySelector(".coba2")
export const coba3 = document.querySelector(".coba3")
export const recentlist = document.getElementById("list-recent")
export const recentslist = document.getElementById("list-recents")


let requestid = 0;
let requestid2 = 0;

export let yangdipilih = "";


export async function searchMakanan(pilihann) {

    const reqq = ++requestid;
    NoneLabel.innerHTML = "";
    const lbl = document.createElement("label");
    let clickk = 0;
    ListMakanan.innerHTML = "";

    let url = `${SupabaseUrl}?select=*`;
    if (search.value.trim() !== "") {
        url += "&nama=ilike.*" + encodeURIComponent(search.value.trim()) + "*";
    }

    if (pilihann != "") {
        url += "&provinsi=eq." + encodeURIComponent(pilihann);
    }


    let respon = await fetch(url, {
        headers: {
            "apikey": api_key
        }
    });

    console.log(pilihann);


    let data = await respon.json();

    console.log(data);

    if (data.length === 0 && search.value.trim() !== "") {
        let url2 = "https://pnplibrcrxgpguxpufmz.supabase.co/rest/v1/kuliner?select=*";

        if (pilihann != "") {
            url2 += "&provinsi=eq." + encodeURIComponent(pilihann);
        }

        respon = await fetch(url2, {
            headers: {
                "apikey": api_key
            }

        });

        data = await respon.json();
    }

    if (reqq !== requestid) {
        return;
    }

    data.forEach((makanan, index) => {

        const div = document.createElement("div");

        div.classList.add("makanan");
        div.setAttribute("role", "button");
        div.className = "item_div_button";
        div.id = makanan.id;
        TopItemBN.id = makanan.id;

        //div.style.backgroundImage = `url('${makanan.image_url}')`;
        if (index % 2 === 0) {
            div.style.backgroundColor = "#FCE7F3";
        } else {
            div.style.backgroundColor = "#EAF7F0";
        }

        div.innerHTML = `
            <div class="top-item">
                <img class="makanan mk" src="${makanan.image_url}" alt="${makanan.nama}" class="item-image">
               
            </div>
            <div class="bottom-item">
                <p class="fa-solid fa-location-dot dhr"> ${makanan.daerah}</p>
                <h3>${makanan.nama}</h3>
                <p class="p_dsk">${makanan.deskripsi_singkat}</p>
                <a class="lisens" href="${makanan.image_url}" target="_blank" rel="noopener noreferrer">Sumber Gambar</a>
            </div>
            
        `;

        ListMakanan.appendChild(div);

    });

    if (data.length == "") {
        NoneLabel.style = "display: flex;"
        lbl.className = "tidak_ditemukan";
        lbl.textContent = "Tidak Ditemukan " + "'" + search.value.trim() + "'";

        NoneLabel.appendChild(lbl);
        console.log("tidak ada " + search.value);


    } else {
        NoneLabel.innerHTML = "";
    }
}

export async function filter(pilihann) {
    reqq = ++requestid;
    const url = "https://pnplibrcrxgpguxpufmz.supabase.co/rest/v1/kuliner?select=*&provinsi=ilike.*" + encodeURIComponent(pilihann);
    searchMakanan(pilihann);

    ListMakanan.innerHTML = "";

    const respon = await fetch(url, {
        headers: {
            "apikey": api_key
        }
    });
    console.log(url);

    const data = await respon.json();

    console.log(data);


    if (reqq !== requestid) {
        reqq = 0;
        return;
    }



    data.forEach(makanan => {

        NoneLabel.style = "display: none;"
        const div = document.createElement("div");

        div.classList.add("makanan");
        div.setAttribute("role", "button");
        div.className = "item_div_button";
        div.id = makanan.id;


        if (makanan.id % 2 === 0) {
            div.style.backgroundColor = "#FCE7F3";
        } else {
            div.style.backgroundColor = "#EAF7F0";
        }

        div.innerHTML = `
            <div class="top-item">
                <img class="makanan mk" src="${makanan.image_url}" alt="${makanan.nama}" class="item-image">
            </div>
            <div class="bottom-item">
                <p class="fa-solid fa-location-dot dhr"> ${makanan.daerah}</p>
                <h3>${makanan.nama}</h3>
                <p class="p_dsk">${makanan.deskripsi_singkat}</p>
                <a class="lisens" href="${makanan.image_url}" target="_blank" rel="noopener noreferrer">Sumber Gambar</a>
            </div>
            
        `;

        ListMakanan.appendChild(div);


    });

}


 export async function provinsidrpdwn() {
    const provinsi_set = new Set()
    const url = "https://pnplibrcrxgpguxpufmz.supabase.co/rest/v1/kuliner?select=provinsi"
    ListMakanan.innerHTML = "";
    const respon = await fetch(url, {
        headers: {
            "apikey": api_key
        }
    });
    console.log(url);

    const data = await respon.json();

    console.log(data);

    data.sort((a, b) => a.provinsi.localeCompare(b.provinsi));

    data.forEach(daerah => {
        if (provinsi_set.has(daerah.provinsi)) {
            return
        }
        provinsi_set.add(daerah.provinsi)
        const option = document.createElement("option")

        option.className = "provinsi-option";
        option.value = daerah.provinsi;
        option.textContent = daerah.provinsi;

        PilihanFilter.appendChild(option);

    })

}

export async function coba() {

    const reqq = ++requestid2;
    let url = `https://pnplibrcrxgpguxpufmz.supabase.co/rest/v1/kuliner?select=*&id`;
    const respon = await fetch(url, {
        headers: {
            "apikey": api_key
        }
    });

    const data = await respon.json();

    if (reqq !== requestid2) {
        return;
    }

    let dataacak = [...new Set(data.map(item => item.provinsi))];

    let dataa = dataacak.sort(() => Math.random() - 0.5).slice(0, 3);
    console.log(dataa);

    list_coba.innerHTML = "";

    if (dataa.length < 3) {
        console.error("Tidak cukup data untuk menampilkan 3 item acak.");

    } else {
        dataa.forEach((provinsi, index) => {


            const a = document.createElement("a")

            a.href = "#"
            a.className = `cobaa coba${index + 1}`
            a.textContent = provinsi;

            a.addEventListener("click", (e) => {
                e.preventDefault();
                const provinsi = a.textContent;

                search.value = "";
                PilihanFilter.value = provinsi;
                yangdipilih = provinsi;

                searchMakanan(yangdipilih);

            })

            if (index % 2 === 0) {
                a.style.backgroundColor = "#FCE7F3";
            } else {
                a.style.backgroundColor = "#EAF7F0";
            }

            list_coba.appendChild(a)
        })
    }



}



export function showrecent() {
    const recentdata = JSON.parse(localStorage.getItem("recentsearch")) || [];
    const recentdatas = JSON.parse(localStorage.getItem("recentsearch")) || [];

    recentlist.innerHTML = "";
    recentslist.innerHTML = "";

    recentdata.forEach(l => {
        const li = document.createElement("li");

        li.className = "item-recent";
        li.textContent = l;

        recentlist.appendChild(li)
    })

    recentdatas.forEach(l => {
        const li = document.createElement("li");

        li.className = "item-recent";
        li.textContent = l;

        recentslist.appendChild(li)
    })
}

export function addrecent(key) {
    key = key.trim();

    if (!key) return;

    let recentdata = JSON.parse(localStorage.getItem("recentsearch")) || [];

    recentdata = recentdata.filter(item => item !== key);
    recentdata.unshift(key);
    recentdata = recentdata.slice(0, 5);

    localStorage.setItem("recentsearch", JSON.stringify(recentdata)); 
}
