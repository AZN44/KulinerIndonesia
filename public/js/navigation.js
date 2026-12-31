import { searchMakanan, search, SearchBtn, ListMakanan } from "./search.js"
import { ambildatabtn, BtnBackPJ, ImgPenjelasan, KotakPenjelasan, ParagrafPenjelasan, makananSekarang, lisens, TextTopFav, sleep } from "./penjelasan.js"
import { simpanfav, favlists } from "./favorite.js"

const liNav = document.querySelectorAll(".menus")
export const Beranda = document.querySelectorAll(".Beranda")
export const FavPage = document.querySelectorAll(".favorit-div")
export const AboutPage = document.querySelectorAll(".aboutme")
export const SearchNav = document.querySelectorAll(".search_nav")
export const DropdownMenu = document.querySelectorAll(".dropdown")
export const favlist = document.querySelector(".list-fav")


export function SelectMenu(PilihanMenu) {
    console.log('selectmenu jalan');
    [Beranda, SearchNav, FavPage, AboutPage].forEach((items) => {
        items.forEach((item) => {
            item.style.display = "none";
        });
    });

    PilihanMenu.forEach((item) => {
        item.style.display = "flex";
    });

    DropdownMenu.forEach(d => {
        d.classList.toggle('open-dropdown-menu', false);
    });

    KotakPenjelasan.forEach(k => {
        k.style.display = "none";
    });

    if (PilihanMenu === FavPage) {
        favlist.style.display = "flex";
        simpanfav();
    }

    if (PilihanMenu === SearchNav) {
        ListMakanan.style.display = "grid";
    }
};
