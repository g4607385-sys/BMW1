/* ==========================================================================
   1. BMW AVTOMOBILLAR MA'LUMOTLAR BAZASI (36 TA ORIGINAL MODEL)
   ========================================================================== */
const bmwCars = [
    // --- BMW M-SERIES ---
    {
        id: 1,
        name: "BMW M3 Competition",
        series: "M",
        category: "M-Series",
        year: 2025,
        price: 92000,
        speed: "290 km/soat",
        acceleration: "3.5 s (0-100)",
        engine: "3.0L M TwinPower Turbo (510 ot kuchi)",
        transmission: "8-pog‘onali M Steptronic",
        image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=900&q=80",
        description: "Afsonaviy sport sedani. M xDrive to‘liq uzatma tizimi va poyga treklariga moslashtirilgan shassi."
    },
    {
        id: 2,
        name: "BMW M4 Competition Coupé",
        series: "M",
        category: "M-Series",
        year: 2025,
        price: 96500,
        speed: "290 km/soat",
        acceleration: "3.4 s (0-100)",
        engine: "3.0L 6-silindrli Bi-Turbo (530 ot kuchi)",
        transmission: "8-pog‘onali M Steptronic",
        image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=900&q=80",
        description: "Agresiv aerodinamik dizayn va uglerod tolali tomga ega yuqori unumdor sport kupe."
    },
    {
        id: 3,
        name: "BMW M4 CSL",
        series: "M",
        category: "M-Series",
        year: 2024,
        price: 145000,
        speed: "307 km/soat",
        acceleration: "3.7 s (0-100)",
        engine: "3.0L M TwinPower Turbo (550 ot kuchi)",
        transmission: "8-pog‘onali M Steptronic",
        image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80",
        description: "Cheklangan seriyadagi yengillashtirilgan poyga kupesi. Nyurburgring rekordchisi."
    },
    {
        id: 4,
        name: "BMW M5 Competition",
        series: "M",
        category: "M-Series",
        year: 2025,
        price: 128000,
        speed: "305 km/soat",
        acceleration: "3.3 s (0-100)",
        engine: "4.4L V8 M TwinPower Turbo (625 ot kuchi)",
        transmission: "8-pog‘onali M Steptronic",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",
        description: "Biznes-klass hashamati va superkar dinamikasini o‘zida mujassam etgan afsonaviy sedan."
    },
    {
        id: 5,
        name: "BMW M5 CS",
        series: "M",
        category: "M-Series",
        year: 2024,
        price: 158000,
        speed: "305 km/soat",
        acceleration: "3.0 s (0-100)",
        engine: "4.4L V8 Twin-Turbo (635 ot kuchi)",
        transmission: "8-pog‘onali M Steptronic",
        image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=900&q=80",
        description: "BMW M tarixidagi eng kuchli va tezkor sedan. Oltin bronza detallar va karbon o‘rindiqlar."
    },
    {
        id: 6,
        name: "BMW M8 Competition Coupé",
        series: "M",
        category: "M-Series",
        year: 2025,
        price: 152000,
        speed: "305 km/soat",
        acceleration: "3.2 s (0-100)",
        engine: "4.4L V8 M TwinPower Turbo (625 ot kuchi)",
        transmission: "8-pog‘onali M Steptronic",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=80",
        description: "Flagman sport kupesi. Maksimal hashamat, Merino charm salon va murosasiz tezlik."
    },
    {
        id: 7,
        name: "BMW M8 Gran Coupé",
        series: "M",
        category: "M-Series",
        year: 2025,
        price: 149000,
        speed: "305 km/soat",
        acceleration: "3.2 s (0-100)",
        engine: "4.4L V8 Twin-Turbo (625 ot kuchi)",
        transmission: "8-pog‘onali M Steptronic",
        image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=900&q=80",
        description: "4 eshikli sport kupe. Keng orqa o‘rindiqlar va superkar xarakterining mukammal uyg‘unligi."
    },
    {
        id: 8,
        name: "BMW M2 Coupé",
        series: "M",
        category: "M-Series",
        year: 2025,
        price: 72000,
        speed: "285 km/soat",
        acceleration: "4.0 s (0-100)",
        engine: "3.0L M TwinPower Turbo (480 ot kuchi)",
        transmission: "6-mexanik / 8-avtomat",
        image: "https://images.unsplash.com/photo-1628519592419-bf288f08cef5?auto=format&fit=crop&w=900&q=80",
        description: "Ixcham o‘lcham, orqa g‘ildirakdan tortish va sof haydash zavqini beruvchi sport kupe."
    },
    {
        id: 9,
        name: "BMW M3 Touring",
        series: "M",
        category: "M-Series",
        year: 2025,
        price: 104000,
        speed: "280 km/soat",
        acceleration: "3.6 s (0-100)",
        engine: "3.0L M TwinPower Turbo (510 ot kuchi)",
        transmission: "8-pog‘onali M Steptronic",
        image: "https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?auto=format&fit=crop&w=900&q=80",
        description: "Oilaviy amaliylik va haqiqiy M3 poyga dinamikasini birlashtirgan universal model."
    },
    {
        id: 10,
        name: "BMW XM Label Red",
        series: "M",
        category: "M-Series",
        year: 2025,
        price: 185000,
        speed: "290 km/soat",
        acceleration: "3.8 s (0-100)",
        engine: "4.4L V8 Plug-in Hybrid (748 ot kuchi)",
        transmission: "8-pog‘onali M Steptronic",
        image: "https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&w=900&q=80",
        description: "BMW M bo‘linmasining eng kuchli gibrid krossoveri. Eksklyuziv dizayn va mislsiz quvvat."
    },

    // --- BMW X-SERIES (SUV / CROSSOVER) ---
    {
        id: 11,
        name: "BMW X1 xDrive28i",
        series: "X",
        category: "X-Series",
        year: 2025,
        price: 46500,
        speed: "238 km/soat",
        acceleration: "6.4 s (0-100)",
        engine: "2.0L TwinPower Turbo (245 ot kuchi)",
        transmission: "7-pog‘onali Steptronic",
        image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
        description: "Shahar uchun qulay, tejamkor va zamonaviy BMW Curved Display bilan jihozlangan ixcham SUV."
    },
    {
        id: 12,
        name: "BMW X2 M35i xDrive",
        series: "X",
        category: "X-Series",
        year: 2025,
        price: 54000,
        speed: "250 km/soat",
        acceleration: "5.4 s (0-100)",
        engine: "2.0L M TwinPower Turbo (300 ot kuchi)",
        transmission: "7-pog‘onali Steptronic Sport",
        image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
        description: "Sportcha kupe siluetiga ega dinamik ixcham krossover."
    },
    {
        id: 13,
        name: "BMW X3 M40i",
        series: "X",
        category: "X-Series",
        year: 2025,
        price: 66000,
        speed: "250 km/soat",
        acceleration: "4.8 s (0-100)",
        engine: "3.0L 6-silindrli Mild-Hybrid (382 ot kuchi)",
        transmission: "8-pog‘onali Steptronic",
        image: "https://images.unsplash.com/photo-1556800572-1b8aeef2c54f?auto=format&fit=crop&w=900&q=80",
        description: "O‘rta o‘lchamli krossoverlar orasida boshqaruvchanlik va qulaylik etaloni."
    },
    {
        id: 14,
        name: "BMW X4 M Competition",
        series: "X",
        category: "X-Series",
        year: 2025,
        price: 89000,
        speed: "285 km/soat",
        acceleration: "3.8 s (0-100)",
        engine: "3.0L M TwinPower Turbo (510 ot kuchi)",
        transmission: "8-pog‘onali M Steptronic",
        image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=80",
        description: "Sports Activity Coupé (SAC) sinfining yorqin vakili. Yuqori tezlik va nafis dizayn."
    },
    {
        id: 15,
        name: "BMW X5 xDrive40i",
        series: "X",
        category: "X-Series",
        year: 2025,
        price: 78500,
        speed: "250 km/soat",
        acceleration: "5.4 s (0-100)",
        engine: "3.0L TwinPower Turbo (380 ot kuchi)",
        transmission: "8-pog‘onali Steptronic",
        image: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=900&q=80",
        description: "Dunyoga mashhur premium SAV. Pnevmatik osma va hashamatli Kristall interyer detallari."
    },
    {
        id: 16,
        name: "BMW X5 M Competition",
        series: "X",
        category: "X-Series",
        year: 2025,
        price: 132000,
        speed: "290 km/soat",
        acceleration: "3.8 s (0-100)",
        engine: "4.4L V8 M TwinPower Turbo (625 ot kuchi)",
        transmission: "8-pog‘onali M Steptronic",
        image: "https://images.unsplash.com/photo-1580274455191-1c62238fa333?auto=format&fit=crop&w=900&q=80",
        description: "Yo‘ltanlamas imkoniyatlari va poyga avtomobili tezligini birlashtirgan monster."
    },
    {
        id: 17,
        name: "BMW X6 xDrive40i",
        series: "X",
        category: "X-Series",
        year: 2025,
        price: 84000,
        speed: "250 km/soat",
        acceleration: "5.3 s (0-100)",
        engine: "3.0L TwinPower Turbo (380 ot kuchi)",
        transmission: "8-pog‘onali Steptronic",
        image: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=900&q=80",
        description: "Iconic Glow yoritiluvchi radiator panjarasi va sportcha kupe tom chizig‘i."
    },
    {
        id: 18,
        name: "BMW X6 M Competition",
        series: "X",
        category: "X-Series",
        year: 2025,
        price: 138000,
        speed: "290 km/soat",
        acceleration: "3.8 s (0-100)",
        engine: "4.4L V8 Twin-Turbo (625 ot kuchi)",
        transmission: "8-pog‘onali M Steptronic",
        image: "https://images.unsplash.com/photo-1619682817481-e994891cd1f5?auto=format&fit=crop&w=900&q=80",
        description: "Ko‘chalarda barchaning e’tiborini tortuvchi o‘ta kuchli va hashamatli krossover-kupe."
    },
    {
        id: 19,
        name: "BMW X7 xDrive40i",
        series: "X",
        category: "X-Series",
        year: 2025,
        price: 98000,
        speed: "245 km/soat",
        acceleration: "5.8 s (0-100)",
        engine: "3.0L TwinPower Turbo (380 ot kuchi)",
        transmission: "8-pog‘onali Steptronic",
        image: "https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=900&q=80",
        description: "7 o‘rindiqli hashamatli flagman SUV. Panorama Sky Lounge tom va Bowers & Wilkins audio."
    },
    {
        id: 20,
        name: "BMW X7 M60i xDrive",
        series: "X",
        category: "X-Series",
        year: 2025,
        price: 124000,
        speed: "250 km/soat",
        acceleration: "4.7 s (0-100)",
        engine: "4.4L V8 M TwinPower Turbo (530 ot kuchi)",
        transmission: "8-pog‘onali M Steptronic",
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=80",
        description: "V8 dvigatel quvvatiga ega eng yuqori darajadagi oilaviy va biznes krossover."
    },

    // --- BMW i-SERIES (ELECTRIC) ---
    {
        id: 21,
        name: "BMW i4 eDrive40",
        series: "i",
        category: "i-Series",
        year: 2025,
        price: 62000,
        speed: "190 km/soat",
        acceleration: "5.5 s (0-100)",
        engine: "Elektr motor (340 ot kuchi, 590 km zaxira)",
        transmission: "1-pog‘onali avtomat",
        image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=900&q=80",
        description: "Bir quvvatlashda 590 km masofa bosuvchi zamonaviy elektr Gran Coupé."
    },
    {
        id: 22,
        name: "BMW i4 M50",
        series: "i",
        category: "i-Series",
        year: 2025,
        price: 74500,
        speed: "225 km/soat",
        acceleration: "3.9 s (0-100)",
        engine: "Dual Electric Motor (544 ot kuchi)",
        transmission: "1-pog‘onali avtomat",
        image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=900&q=80",
        description: "BMW M bo‘linmasining birinchi to‘liq elektr sport avtomobili. Hans Zimmer maxsus ovoz effekti."
    },
    {
        id: 23,
        name: "BMW i5 eDrive40",
        series: "i",
        category: "i-Series",
        year: 2025,
        price: 71000,
        speed: "193 km/soat",
        acceleration: "6.0 s (0-100)",
        engine: "Elektr motor (340 ot kuchi, 582 km zaxira)",
        transmission: "1-pog‘onali avtomat",
        image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=900&q=80",
        description: "Yangi avlod elektr biznes-sedani. Interaction Bar va vegan-charm salon."
    },
    {
        id: 24,
        name: "BMW i5 M60 xDrive",
        series: "i",
        category: "i-Series",
        year: 2025,
        price: 88000,
        speed: "230 km/soat",
        acceleration: "3.8 s (0-100)",
        engine: "Dual Electric Motor (601 ot kuchi)",
        transmission: "1-pog‘onali avtomat",
        image: "https://images.unsplash.com/photo-1571607388263-1044f9ea01dd?auto=format&fit=crop&w=900&q=80",
        description: "601 ot kuchiga ega to‘liq uzatmali elektr super-sedan."
    },
    {
        id: 25,
        name: "BMW i7 xDrive60",
        series: "i",
        category: "i-Series",
        year: 2025,
        price: 129000,
        speed: "240 km/soat",
        acceleration: "4.7 s (0-100)",
        engine: "Dual Electric Motor (544 ot kuchi, 625 km)",
        transmission: "1-pog‘onali avtomat",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=80",
        description: "31.3 dyuymli 8K BMW Theatre Screen kinoteatr ekraniga ega hashamatli flagman."
    },
    {
        id: 26,
        name: "BMW i7 M70 xDrive",
        series: "i",
        category: "i-Series",
        year: 2025,
        price: 168000,
        speed: "250 km/soat",
        acceleration: "3.7 s (0-100)",
        engine: "Dual Electric Motor (660 ot kuchi)",
        transmission: "1-pog‘onali avtomat",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",
        description: "Eng kuchli elektr BMW flagmani. 1100 Nm aylanish momenti va mutlaq sukunat."
    },
    {
        id: 27,
        name: "BMW iX xDrive50",
        series: "i",
        category: "i-Series",
        year: 2025,
        price: 94000,
        speed: "200 km/soat",
        acceleration: "4.6 s (0-100)",
        engine: "Dual Electric Motor (523 ot kuchi, 630 km)",
        transmission: "1-pog‘onali avtomat",
        image: "https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&w=900&q=80",
        description: "Kelajak texnologiyalari asosida yaratilgan innovatsion elektr krossover."
    },
    {
        id: 28,
        name: "BMW iX1 xDrive30",
        series: "i",
        category: "i-Series",
        year: 2025,
        price: 53000,
        speed: "180 km/soat",
        acceleration: "5.6 s (0-100)",
        engine: "Dual Electric Motor (313 ot kuchi, 440 km)",
        transmission: "1-pog‘onali avtomat",
        image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=900&q=80",
        description: "Kundalik shahar hayoti uchun ideal, tezkor va ekologik toza ixcham krossover."
    },

    // --- BMW SEDAN, COUPE & ROADSTER (3, 4, 5, 7, 8, Z4) ---
    {
        id: 29,
        name: "BMW 330i M Sport",
        series: "3/4/5",
        category: "Sedan",
        year: 2025,
        price: 51500,
        speed: "250 km/soat",
        acceleration: "5.6 s (0-100)",
        engine: "2.0L TwinPower Turbo (258 ot kuchi)",
        transmission: "8-pog‘onali Steptronic Sport",
        image: "https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?auto=format&fit=crop&w=900&q=80",
        description: "Dunyodagi eng mashhur sport sedani. M Sport osma va mukammal vazn taqsimoti."
    },
    {
        id: 30,
        name: "BMW M340i xDrive",
        series: "3/4/5",
        category: "Sedan",
        year: 2025,
        price: 63500,
        speed: "250 km/soat",
        acceleration: "4.4 s (0-100)",
        engine: "3.0L 6-silindrli TwinPower Turbo (382 ot kuchi)",
        transmission: "8-pog‘onali Steptronic Sport",
        image: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=900&q=80",
        description: "Kundalik qulaylik va M3 ga yaqin dinamikani istovchilar uchun eng maqbul tanlov."
    },
    {
        id: 31,
        name: "BMW 430i Coupé M Sport",
        series: "3/4/5",
        category: "Sedan",
        year: 2025,
        price: 56000,
        speed: "250 km/soat",
        acceleration: "5.8 s (0-100)",
        engine: "2.0L TwinPower Turbo (258 ot kuchi)",
        transmission: "8-pog‘onali Steptronic",
        image: "https://images.unsplash.com/photo-1607853202273-797f1c22a38e?auto=format&fit=crop&w=900&q=80",
        description: "Jozibali kupe dizayni, lazer faralar va zamonaviy iDrive 8.5 tizimi."
    },
    {
        id: 32,
        name: "BMW 530i xDrive",
        series: "3/4/5",
        category: "Sedan",
        year: 2025,
        price: 68000,
        speed: "250 km/soat",
        acceleration: "6.1 s (0-100)",
        engine: "2.0L TwinPower Turbo Mild-Hybrid (258 ot kuchi)",
        transmission: "8-pog‘onali Steptronic",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=900&q=80",
        description: "Yangi avlod biznes-sedan. Intellektual haydovchi yordamchilari va keng salon."
    },
    {
        id: 33,
        name: "BMW 540i xDrive",
        series: "3/4/5",
        category: "Sedan",
        year: 2025,
        price: 76500,
        speed: "250 km/soat",
        acceleration: "4.7 s (0-100)",
        engine: "3.0L 6-silindrli Turbo (381 ot kuchi)",
        transmission: "8-pog‘onali Steptronic",
        image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=900&q=80",
        description: "Olti silindrli dvigatelning silliq ishlashi va yuqori tezlikdagi barqarorlik."
    },
    {
        id: 34,
        name: "BMW 740i Executive",
        series: "7/8/Z",
        category: "Sedan",
        year: 2025,
        price: 108000,
        speed: "250 km/soat",
        acceleration: "5.4 s (0-100)",
        engine: "3.0L TwinPower Turbo (380 ot kuchi)",
        transmission: "8-pog‘onali Steptronic",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=900&q=80",
        description: "Avtomatik ochiluvchi eshiklar, massajli Executive Lounge o‘rindiqlar va oliy maqom."
    },
    {
        id: 35,
        name: "BMW 760i xDrive V8",
        series: "7/8/Z",
        category: "Sedan",
        year: 2025,
        price: 134000,
        speed: "250 km/soat",
        acceleration: "4.2 s (0-100)",
        engine: "4.4L V8 TwinPower Turbo (544 ot kuchi)",
        transmission: "8-pog‘onali Steptronic",
        image: "https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=900&q=80",
        description: "V8 dvigateliga ega hashamatli limuzin darajasidagi flagman sedan."
    },
    {
        id: 36,
        name: "BMW Z4 M40i Roadster",
        series: "7/8/Z",
        category: "Sedan",
        year: 2025,
        price: 69500,
        speed: "250 km/soat",
        acceleration: "4.5 s (0-100)",
        engine: "3.0L 6-silindrli TwinPower Turbo (382 ot kuchi)",
        transmission: "8-pog‘onali Steptronic Sport",
        image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80",
        description: "Ochiq osmon ostida unutilmas his-tuyg‘ularni taqdim etuvchi klassik sport rodster."
    }
];

/* ==========================================================================
   2. DOM ELEMENTLARINI TANLASH
   ========================================================================== */
const carsGrid = document.getElementById("carsGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const seriesFilter = document.getElementById("seriesFilter");
const sortFilter = document.getElementById("sortFilter");
const resultsCount = document.getElementById("resultsCount");
const resetFiltersBtn = document.getElementById("resetFilters");

const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

let selectedCarForOrder = null;

/* ==========================================================================
   3. AVTOMOBILLARNI EKRANGA CHIQARISH (RENDER)
   ========================================================================== */
function formatPrice(price) {
    return "$" + price.toLocaleString("en-US");
}

function renderCars(carsList) {
    carsGrid.innerHTML = "";
    resultsCount.textContent = `${carsList.length} ta avtomobil ko‘rsatilmoqda`;

    if (carsList.length === 0) {
        carsGrid.innerHTML = `
            <div class="no-results">
                <h3>Hech qanday avtomobil topilmadi</h3>
                <p style="color: var(--text-gray); margin: 10px 0 20px;">Qidiruv so‘zini o‘zgartiring yoki filtrlarni tozalang.</p>
                <button class="btn btn-primary" onclick="resetAllFilters()">Barcha modellarni ko‘rish</button>
            </div>
        `;
        return;
    }

    carsList.forEach(car => {
        const card = document.createElement("article");
        card.className = "car-card";
        card.innerHTML = `
            <div class="car-img-wrapper">
                <img src="${car.image}" alt="${car.name}" loading="lazy">
                <span class="car-badge">${car.category}</span>
                <span class="car-year-badge">${car.year}</span>
            </div>
            <div class="car-body">
                <h3 class="car-title">${car.name}</h3>
                <div class="car-price">${formatPrice(car.price)}</div>
                <div class="car-specs">
                    <div class="spec-item">
                        <span class="spec-label">Maks. tezlik</span>
                        <span class="spec-value">${car.speed}</span>
                    </div>
                    <div class="spec-item">
                        <span class="spec-label">Tezlanish</span>
                        <span class="spec-value">${car.acceleration}</span>
                    </div>
                    <div class="spec-item" style="grid-column: 1 / -1;">
                        <span class="spec-label">Dvigatel turi</span>
                        <span class="spec-value">${car.engine}</span>
                    </div>
                </div>
                <div class="car-actions">
                    <button class="btn btn-outline" onclick="openDetailsModal(${car.id})">Batafsil</button>
                    <button class="btn btn-primary" onclick="openBuyModal(${car.id})">Sotib olish</button>
                </div>
            </div>
        `;
        carsGrid.appendChild(card);
    });
}

/* ==========================================================================
   4. QIDIRUV, FILTER VA SARALASH FUNKSIYASI
   ========================================================================== */
function filterAndSortCars() {
    const query = searchInput.value.toLowerCase().trim();
    const category = categoryFilter.value;
    const series = seriesFilter.value;
    const sortBy = sortFilter.value;

    let filtered = bmwCars.filter(car => {
        const matchesSearch = car.name.toLowerCase().includes(query) ||
                              car.engine.toLowerCase().includes(query);
        const matchesCategory = category === "all" || car.category === category;
        const matchesSeries = series === "all" || car.series === series;

        return matchesSearch && matchesCategory && matchesSeries;
    });

    // Saralash
    if (sortBy === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sortBy === "year-desc") {
        filtered.sort((a, b) => b.year - a.year);
    }

    renderCars(filtered);
}

function resetAllFilters() {
    searchInput.value = "";
    categoryFilter.value = "all";
    seriesFilter.value = "all";
    sortFilter.value = "default";
    renderCars(bmwCars);
}

function quickFilter(seriesCode) {
    seriesFilter.value = seriesCode;
    categoryFilter.value = "all";
    searchInput.value = "";
    filterAndSortCars();
}

searchInput.addEventListener("input", filterAndSortCars);
categoryFilter.addEventListener("change", filterAndSortCars);
seriesFilter.addEventListener("change", filterAndSortCars);
sortFilter.addEventListener("change", filterAndSortCars);
resetFiltersBtn.addEventListener("click", resetAllFilters);

/* ==========================================================================
   5. MODAL OYNALAR BOSHQARUVI (RO'YXATDAN O'TISH, SOTIB OLISH, BATAFSIL)
   ========================================================================== */
function openModal(modalId) {
    document.getElementById(modalId).classList.add("active");
    document.body.style.overflow = "hidden";
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove("active");
    document.body.style.overflow = "auto";
}

// Yopish tugmalari va fon bosilganda yopish
document.querySelectorAll("[data-close]").forEach(btn => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close")));
});

document.querySelectorAll(".modal-backdrop").forEach(backdrop => {
    backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
            closeModal(backdrop.id);
        }
    });
});

// Ro'yxatdan o'tish modalini ochish
document.getElementById("openRegModal").addEventListener("click", () => openModal("regModal"));
document.getElementById("openRegModalMobile").addEventListener("click", () => {
    navLinks.classList.remove("open");
    openModal("regModal");
});

// Batafsil ma'lumot modalini ochish
function openDetailsModal(carId) {
    const car = bmwCars.find(c => c.id === carId);
    if (!car) return;

    const detailsContent = document.getElementById("detailsContent");
    detailsContent.innerHTML = `
        <div class="details-layout">
            <div>
                <img src="${car.image}" alt="${car.name}">
            </div>
            <div>
                <span class="section-tag">${car.category} • ${car.year} YIL</span>
                <h3 style="font-size: 1.6rem; margin-bottom: 8px;">${car.name}</h3>
                <div style="font-size: 1.5rem; font-weight: 800; color: var(--bmw-light-blue); margin-bottom: 12px;">
                    ${formatPrice(car.price)}
                </div>
                <p style="color: var(--text-gray); font-size: 0.92rem;">${car.description}</p>
                <div class="details-specs-list">
                    <div class="d-spec"><span>Dvigatel</span><strong>${car.engine}</strong></div>
                    <div class="d-spec"><span>Maksimal tezlik</span><strong>${car.speed}</strong></div>
                    <div class="d-spec"><span>0-100 km/soat</span><strong>${car.acceleration}</strong></div>
                    <div class="d-spec"><span>Uzatmalar qutisi</span><strong>${car.transmission}</strong></div>
                </div>
                <button class="btn btn-primary btn-block" onclick="closeModal('detailsModal'); openBuyModal(${car.id});">
                    Hoziroq sotib olish
                </button>
            </div>
        </div>
    `;
    openModal("detailsModal");
}

// Sotib olish modalini ochish
function openBuyModal(carId) {
    const car = bmwCars.find(c => c.id === carId);
    if (!car) return;

    selectedCarForOrder = car;
    const summary = document.getElementById("buyCarSummary");
    summary.innerHTML = `
        <img src="${car.image}" alt="${car.name}">
        <div>
            <h4>${car.name} (${car.year})</h4>
            <span>${formatPrice(car.price)}</span>
        </div>
    `;

    // Oldingi xatolarni tozalash
    document.getElementById("errBuyerName").textContent = "";
    document.getElementById("errBuyerPhone").textContent = "";
    openModal("buyModal");
}

/* ==========================================================================
   6. FORMALARNI TEKSHIRISH (VALIDATION) VA YUBORISH
   ========================================================================== */
function showToast(title, message) {
    const toast = document.getElementById("toast");
    document.getElementById("toastTitle").textContent = title;
    document.getElementById("toastMessage").textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 4500);
}

// Ro'yxatdan o'tish formasini tekshirish
const regForm = document.getElementById("regForm");
regForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("regName").value.trim();
    const phone = document.getElementById("regPhone").value.trim();
    const email = document.getElementById("regEmail").value.trim();
    const pass = document.getElementById("regPass").value;
    const passConfirm = document.getElementById("regPassConfirm").value;

    let isValid = true;

    // Xatolarni tozalash
    document.querySelectorAll("#regForm .error-msg").forEach(el => el.textContent = "");

    if (name.length < 3) {
        document.getElementById("errRegName").textContent = "Ism va familiyani to‘liq kiriting (kamida 3 ta harf).";
        isValid = false;
    }

    const phoneRegex = /^[+]?[0-9\s\-()]{9,18}$/;
    if (!phoneRegex.test(phone)) {
        document.getElementById("errRegPhone").textContent = "To‘g‘ri telefon raqamini kiriting (masalan: +998 90 123 45 67).";
        isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        document.getElementById("errRegEmail").textContent = "Yaroqli email manzilini kiriting.";
        isValid = false;
    }

    if (pass.length < 6) {
        document.getElementById("errRegPass").textContent = "Parol kamida 6 ta belgidan iborat bo‘lishi kerak.";
        isValid = false;
    }

    if (pass !== passConfirm || passConfirm === "") {
        document.getElementById("errRegPassConfirm").textContent = "Parollar bir-biriga mos kelmadi.";
        isValid = false;
    }

    if (isValid) {
        regForm.reset();
        closeModal("regModal");
        showToast(
            "Muvaffaqiyatli ro‘yxatdan o‘tdingiz!",
            `Xush kelibsiz, ${name}! Shaxsiy kabinetingiz faollashtirildi.`
        );
    }
});

// Sotib olish formasini tekshirish
const buyForm = document.getElementById("buyForm");
buyForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const buyerName = document.getElementById("buyerName").value.trim();
    const buyerPhone = document.getElementById("buyerPhone").value.trim();
    const paymentType = document.getElementById("paymentType").value;

    let isValid = true;
    document.getElementById("errBuyerName").textContent = "";
    document.getElementById("errBuyerPhone").textContent = "";

    if (buyerName.length < 3) {
        document.getElementById("errBuyerName").textContent = "Iltimos, ism va familiyangizni kiriting.";
        isValid = false;
    }

    const phoneRegex = /^[+]?[0-9\s\-()]{9,18}$/;
    if (!phoneRegex.test(buyerPhone)) {
        document.getElementById("errBuyerPhone").textContent = "To‘g‘ri telefon raqamini kiriting.";
        isValid = false;
    }

    if (isValid && selectedCarForOrder) {
        buyForm.reset();
        closeModal("buyModal");
        showToast(
            "Buyurtmangiz qabul qilindi!",
            `Hurmatli ${buyerName}, ${selectedCarForOrder.name} (${paymentType}) bo‘yicha menejerimiz tez orada bog‘lanadi.`
        );
    }
});

/* ==========================================================================
   7. NAVBAR SCROLL VA MOBIL MENYU
   ========================================================================== */
window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
        link.classList.add("active");
    });
});

// Sahifa yuklanganda barcha avtomobillarni chiqarish
document.addEventListener("DOMContentLoaded", () => {
    renderCars(bmwCars);
});




















