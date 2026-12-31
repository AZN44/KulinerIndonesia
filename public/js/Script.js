import {
    SelectMenu, Beranda, FavPage, SearchNav, AboutPage, favlist, DropdownMenu
} from "./navigation.js";
import {
    searchMakanan, search, SearchBtn, ListMakanan, NoneLabel, filter,
    provinsidrpdwn, PilihanFilter, coba, list_coba, coba1, coba2, coba3,
    yangdipilih, showrecent, addrecent
} from "./search.js";
import { simpanfav, favlists } from "./favorite.js";
import { rand, randomimage, BerandaCards, buatCard } from "./homepages.js";
import {
    ambildatabtn, BtnBackPJ, ImgPenjelasan, KotakPenjelasan, ParagrafPenjelasan,
    makananSekarang, lisens, TextTopFav, sleep
} from "./penjelasan.js";

const ItemFitur = document.querySelectorAll(".ftr-item");
const total = ItemFitur.length;

const BerandaSelectionNav = document.querySelector(".Beranda_a");
const menu_a = document.querySelector(".Menu_a");
const SearchSelectionNav = document.querySelector(".Search_a");
const GambarMakanan = document.querySelector(".gmbrmakanan");

const Sc = document.getElementById("Search_div");
const SIS = document.querySelector(".searchinsearch");
const SFN = document.querySelector(".searchforNav");
const recent = document.querySelectorAll(".recent");
const recents = document.querySelectorAll(".recents");
const itemRe = document.querySelectorAll(".item-recent");
const recentlist = document.getElementById("list-recent");
const recentslist = document.getElementById("list-recents");
const ForNavSc = document.getElementById("forNav");

const ParaDeskripsi = document.querySelectorAll(".p_deskrip");
const H3Nama = document.querySelector(".h3_nama");
const KaloriBeranda = document.querySelector(".kalori");
const DaerahBeranda = document.querySelector(".daerahh");

const LabelDaerah2 = document.querySelector(".da2");
const LabelDaerah3 = document.querySelector(".da3");
const NamaH3V2 = document.querySelector(".h3nm2");
const NamaH3V3 = document.querySelector(".h3nm3");

const GambarMKNBN2 = document.querySelector(".gm2");
const GambarMKNBN3 = document.querySelector(".gm3");

const TopTextB = document.querySelectorAll(".top-text-b");

const deskrip1 = document.querySelector(".deskrip1");
const deskrip2 = document.querySelector(".deskrip2");
const deskrip3 = document.querySelector(".deskrip3");

const ttb1 = document.querySelector(".ttb1");
const ttb2 = document.querySelector(".ttb2");
const ttb3 = document.querySelector(".ttb3");

const HomePages = document.querySelectorAll(".home");
const HomeSelection = document.querySelector(".House");
const FavSelection = document.querySelector(".Favorite");
const AboutSelection = document.querySelector(".About");

const BtnAddFavorit = document.querySelectorAll(".btnfav");
const SpanHeart = document.querySelector(".spanlove");

const DeskripsiPara = document.querySelector(".p_dsk1");
const DeskripsiPara2 = document.querySelector(".p_dsk2");
const DeskripsiPara3 = document.querySelector(".p_dsk3");

const BottonItemBN = document.querySelectorAll(".bottom-item");

const posisi = ['pos-center', 'pos-right', 'pos-back', 'pos-left'];

let nav_type = 1;
let isclicked = false;
let clickedd = false;
let mouseon = false;
let CIndex = 0;
let halamansearch = false;
let searchtime;
var A = 1;

const ob = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        console.log({
            halamansearch: halamansearch,
            isIntersecting: entry.isIntersecting,
            display: ForNavSc.style.display
        });

        clearTimeout(searchtime);

        if (!halamansearch) {
            clearTimeout(searchtime);
            ForNavSc.classList.remove("active");
            searchtime = setTimeout(() => {
                ForNavSc.style.display = "none";
            }, 200);
            return;
        }

        if (!entry.isIntersecting) {
            requestAnimationFrame(() => {
                Sc.classList.remove("active");
                ForNavSc.classList.add("active");
            });
            ForNavSc.style.display = "flex";
        } else {
            ForNavSc.classList.remove("active");
            Sc.classList.add("active");
            searchtime = setTimeout(() => {
                ForNavSc.style.visibility = "none";
            }, 600);
        }
    });
}, { threshold: 0 });



ob.observe(Sc);

recent.forEach(r => { r.style.display = "none"; });
recents.forEach(r => { r.style.display = "none"; });
KotakPenjelasan.forEach((p) => { p.style = "display: none;"; });

SIS.addEventListener("input", () => { SFN.value = SIS.value; });
SFN.addEventListener("input", () => { SIS.value = SFN.value; });

SFN.addEventListener("focus", () => {
    showrecent();
    recent.forEach(r => { r.style.display = "flex"; });
});

document.addEventListener("click", (event) => {
    const masihDiSearch = event.target.closest(".scnav");
    if (!masihDiSearch) {
        recent.forEach(r => { r.style.display = "none"; });
    }
});

SIS.addEventListener("focus", () => {
    showrecent();
    recents.forEach(r => { r.style.display = "flex"; });
});

document.addEventListener("click", (event) => {
    const masihDiSearch = event.target.closest(".cnt-search");
    if (!masihDiSearch) {
        recents.forEach(r => { r.style.display = "none"; });
    }
});

recentlist.addEventListener("click", (event) => {
    const item = event.target.closest(".item-recent");
    if (!item) return;

    const keyword = item.textContent.trim();
    SIS.value = keyword;
    SFN.value = keyword;
    searchMakanan(PilihanFilter.value);
});

recentslist.addEventListener("click", (event) => {
    const item = event.target.closest(".item-recent");
    if (!item) return;

    const keyword = item.textContent.trim();
    SIS.value = keyword;
    SFN.value = keyword;
    searchMakanan(PilihanFilter.value);
});

<<<<<<< HEAD
ForNavSc.addEventListener("submit", (event) => {
    event.preventDefault();
=======
ForNavSc.addEventListener("submit", () => {
>>>>>>> d1ad3053da6eb2a31f134e7ca06074c094ae4f60
    searchMakanan(PilihanFilter.value);
    addrecent(SFN.value);
});

<<<<<<< HEAD
Sc.addEventListener("submit", (event) => {
    event.preventDefault();
=======
Sc.addEventListener("submit", () => {
>>>>>>> d1ad3053da6eb2a31f134e7ca06074c094ae4f60
    searchMakanan(PilihanFilter.value);
    addrecent(SIS.value);
});

KotakPenjelasan.forEach((penjelasan) => {
    BtnBackPJ.addEventListener("click", async () => {
        penjelasan.classList.add('animback1');
        penjelasan.style = "animation: color 5s ease infinite, besarkecil1 2s ease;";
        await sleep(2000);

        if (nav_type == 2) {
            SearchNav.forEach(s => {
                s.classList.remove("aback");
                s.style = "display: flex;";
                halamansearch = true;
            });
        } else if (nav_type == 1) {
            Beranda.forEach(Beranda => {
                Beranda.style = "display: flex;";
            });
        } else if (nav_type == 3) {
            FavPage.forEach(fav => {
                fav.style.display = "flex";
                favlist.style = "display: flex;";
                TextTopFav.style = "display: flex;";
            });
        }

        penjelasan.style = "display: none;";
        penjelasan.classList.remove('animback1');
    });
});

ListMakanan.addEventListener("click", async (event) => {
    clearTimeout(searchtime);

    const item = event.target.closest(".item_div_button");
    halamansearch = false;
    ForNavSc.classList.remove("active");

    if (!item) return;

    ListMakanan.classList.add("aback");
    ListMakanan.style.animation = "trans2back 2s ease";

    await sleep(2000);

    SearchNav.forEach(s => { s.style = "display: none"; });

    await ambildatabtn(item.id);
});

TopTextB.forEach(btnb => {
    btnb.addEventListener("click", (event) => {
        ambildatabtn(btnb.id);
<<<<<<< HEAD
        Beranda.forEach(Beranda => { Beranda.style = "display: none;"; });
=======
        console.log(btnb.id);

        Beranda.forEach(Beranda => {
            Beranda.style = "display: none;";
        });

>>>>>>> d1ad3053da6eb2a31f134e7ca06074c094ae4f60
        halamansearch = false;
    });
});

menu_a.addEventListener("focus", () => {
    DropdownMenu.forEach(d => { d.classList.toggle('open-dropdown-menu', true); });
});

menu_a.addEventListener("blur", () => {
    DropdownMenu.forEach(d => { d.classList.toggle('open-dropdown-menu', false); });
});

favlist.addEventListener("click", async (event) => {
    const btndivv = event.target.closest(".item_div_button");
    if (!btndivv) return;

<<<<<<< HEAD
    halamansearch = false;
    favlist.classList.add("aback");
    favlist.style.animation = "trans2back 2s ease";

    await sleep(2000);

    FavPage.forEach(fav => { fav.style.display = "none"; });
=======
    console.log(btndivv.id);
    halamansearch = false;

    favlist.classList.add("aback");
    favlist.style.animation = "trans2back 2s ease";

    console.log("dimulai");

    await sleep(1);

    favlist.style.display = "none";
>>>>>>> d1ad3053da6eb2a31f134e7ca06074c094ae4f60
    ambildatabtn(btndivv.id);
});

export let PilihanFil;
PilihanFilter.addEventListener("change", () => {
    const pilihann = PilihanFilter.value;
    console.log(pilihann);
    PilihanFil = pilihann;
    searchMakanan(PilihanFil);
});

document.addEventListener("click", (event) => {
    const btnfav = event.target.closest(".btnfav");
    if (!btnfav) return;

    event.preventDefault();
    event.stopPropagation();

    console.log("test");
    if (makananSekarang === null) return;

    const id = Number(makananSekarang);
    const sudahDisukai = favlists.includes(id);

    if (sudahDisukai) {
        favlists = favlists.filter(favId => favId !== id);
        console.log("Makanan tidak disukai:", id);
    } else {
        favlists.push(id);
        console.log("Makanan disukai:", id);
    }

    btnfav.classList.toggle("fa-solid", !sudahDisukai);
    btnfav.classList.toggle("fa-regular", sudahDisukai);
    btnfav.classList.toggle("terlist", !sudahDisukai);

    localStorage.setItem("favlist", JSON.stringify(favlists));

    console.log("Daftar makanan favorit:", favlists);
});

const ftrNama = document.querySelector('.ftr-nama');
const ftrpj = document.querySelector('.ftr-penjelasan');
const ftrx = document.querySelector('.fitur');
const h1hd = document.querySelector('.h1_hd');

const pj_singkat = [
    'Memudahkan pengunjung menemukan makanan khas berdasarkan nama makanan.',
    'Menampilkan makanan khas berdasarkan provinsi asalnya.',
    'Menyediakan informasi lengkap mengenai makanan, bahan, kalori, dan cara memasaknya.',
    'Memungkinkan pengunjung menyimpan makanan yang disukai agar mudah ditemukan kembali.'
];
const namafitur = ['Pencarian', 'Filter Provinsi', 'Detail Kuliner', 'Daftar Favorit'];
const colorfitur = ['#D5EEEE', '#252A34', '#DCE8D0', '#D99A9A'];
const textcolorh1 = ['#263746', '#FFFFFF', '#263746', '#263746'];
const textcolornama = ['#245B63', '#A8D5D5', '#40552B', '#713F45'];
const textcolorpj = ['#354F52', '#D1D8E0', '#46513D', '#593F42'];

function FiturRender() {
    console.log('run ganti');

    ItemFitur.forEach((item, i) => {
        const rpos = (i - CIndex + total) % total;
        item.className = 'ftr-item ' + posisi[rpos];
    });

    ftrNama.textContent = namafitur[CIndex];
    ftrNama.style.color = textcolornama[CIndex];
    ftrpj.textContent = pj_singkat[CIndex];
    ftrpj.style.color = textcolorpj[CIndex];
    h1hd.style.color = textcolorh1[CIndex];
    ftrx.style.backgroundColor = colorfitur[CIndex];
}

FiturRender();

setInterval(() => {
    CIndex = (CIndex + 1) % total;
    FiturRender();
}, 6000);

SearchSelectionNav.addEventListener("click", () => {
    SelectMenu(SearchNav);
    halamansearch = true;
    nav_type = 2;
    setActive(SearchSelectionNav)
});

BerandaSelectionNav.addEventListener("click", () => {
    SelectMenu(Beranda);
    halamansearch = false;
    nav_type = 1;
    ForNavSc.classList.remove("active");
    setActive(BerandaSelectionNav)
});

FavSelection.addEventListener("click", () => {
    SelectMenu(FavPage);
    halamansearch = false;
    nav_type = 3;
    ForNavSc.classList.remove("active");
    setActive()
});

AboutSelection.addEventListener("click", () => {
    SelectMenu(AboutPage);
    halamansearch = false;
    ForNavSc.classList.remove("active");
    setActive()
});


//-------------------------------------------

const BFoot = document.querySelector(".berandafooter");
const SFoot = document.querySelector(".searchfooter");
const FFoot = document.querySelector(".favfooter");
const AFoot = document.querySelector(".abfooter")


SFoot.addEventListener("click", () => {
    SelectMenu(SearchNav);
    halamansearch = true;
    nav_type = 2;
    setActive(SearchSelectionNav)
});

BFoot.addEventListener("click", () => {
    SelectMenu(Beranda);
    halamansearch = false;
    nav_type = 1;
    ForNavSc.classList.remove("active");
    setActive(BerandaSelectionNav)
});

FFoot.addEventListener("click", () => {
    SelectMenu(FavPage);
    halamansearch = false;
    nav_type = 3;
    ForNavSc.classList.remove("active");
    setActive()
});

AFoot.addEventListener("click", () => {
    SelectMenu(AboutPage);
    halamansearch = false;
    nav_type = 4;
    ForNavSc.classList.remove("active");
    setActive()
});


let activeItem = null;

function setActive(item) {

    if (!item) {
        activeItem.style.backgroundColor = "white";
        return
    }

    if (activeItem) {
        activeItem.style.backgroundColor = "white";
    }

    activeItem = item.closest("li")
    activeItem.style.backgroundColor = "#C9DDF2";
}

const cobaa = document.querySelectorAll(".cobaa");

cobaa.forEach((cobaa) => {
    cobaa.addEventListener("click", () => {
        yangdipilih = cobaa.textContent.trim();
        filter(yangdipilih);
        pilihann = cobaa.textContent;
        search.value = "";
        PilihanFilter.value = yangdipilih;
        console.log(yangdipilih);
    });
});

<<<<<<< HEAD

BerandaSelectionNav.click();
=======
>>>>>>> d1ad3053da6eb2a31f134e7ca06074c094ae4f60
coba();
randomimage();
SelectMenu(Beranda);
provinsidrpdwn();
searchMakanan(yangdipilih);
showrecent();