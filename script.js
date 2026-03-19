// Currency conversion: USD to Philippine Peso
const USD_TO_PHP = 56;

function formatPrice(usdPrice) {
    return '₱' + (usdPrice * USD_TO_PHP).toLocaleString();
}

// Parts Database
const PARTS_DB = {
    cpu: [
        // Ultra Budget CPUs ($30-60) - For PHP 10,000-15,000 builds
        { id: 'cpu0a', name: 'Intel Celeron G4900', brand: 'Intel', price: 45, specs: '2 Cores / 2 Threads, 3.1 GHz', cores: 2, threads: 2, score: 15, socket: 'LGA1151', releaseDate: '2018-04-01', history: 'Budget Celeron. Basic tasks only.' },
        { id: 'cpu0b', name: 'Intel Pentium Gold G5400', brand: 'Intel', price: 55, specs: '2 Cores / 4 Threads, 3.7 GHz', cores: 2, threads: 4, score: 20, socket: 'LGA1151', releaseDate: '2018-04-01', history: 'Pentium Gold. Hyperthreading on budget.' },
        { id: 'cpu0c', name: 'AMD Athlon 200GE', brand: 'AMD', price: 55, specs: '2 Cores / 4 Threads, 3.2 GHz', cores: 2, threads: 4, score: 18, socket: 'AM4', releaseDate: '2018-09-01', history: 'Athlon with Vega graphics. Budget APU.' },
        { id: 'cpu0d', name: 'AMD Ryzen 3 2200G', brand: 'AMD', price: 65, specs: '4 Cores / 4 Threads, 3.5 GHz', cores: 4, threads: 4, score: 25, socket: 'AM4', releaseDate: '2018-02-12', history: 'Raven Ridge APU. Integrated Vega graphics.' },
        // Intel CPUs - Oldest to Newest
        { id: 'cpu1', name: 'Intel Core i3-9100', brand: 'Intel', price: 89, specs: '4 Cores / 4 Threads, 4.2 GHz', cores: 4, threads: 4, score: 35, socket: 'LGA1151', releaseDate: '2019-04-23', history: '9th Gen Coffee Lake refresh. Entry-level quad core for basic tasks.' },
        { id: 'cpu2', name: 'Intel Core i5-9400F', brand: 'Intel', price: 149, specs: '6 Cores / 6 Threads, 4.1 GHz', cores: 6, threads: 6, score: 48, socket: 'LGA1151', releaseDate: '2019-04-23', history: 'Popular budget gaming CPU without integrated graphics.' },
        { id: 'cpu3', name: 'Intel Core i5-9600K', brand: 'Intel', price: 229, specs: '6 Cores / 6 Threads, 4.6 GHz', cores: 6, threads: 6, score: 58, socket: 'LGA1151', releaseDate: '2018-10-09', history: '9th Gen Coffee Lake. Great for mid-range gaming.' },
        { id: 'cpu4', name: 'Intel Core i7-9700K', brand: 'Intel', price: 349, specs: '8 Cores / 8 Threads, 4.9 GHz', cores: 8, threads: 8, score: 68, socket: 'LGA1151', releaseDate: '2018-10-09', history: '9th Gen flagship with 8 cores. Great for productivity.' },
        { id: 'cpu5', name: 'Intel Core i9-9900K', brand: 'Intel', price: 499, specs: '8 Cores / 16 Threads, 5.0 GHz', cores: 8, threads: 16, score: 78, socket: 'LGA1151', releaseDate: '2018-10-09', history: 'First 9th Gen i9. 8 cores with hyperthreading.' },
        { id: 'cpu6', name: 'Intel Core i5-10400', brand: 'Intel', price: 169, specs: '6 Cores / 12 Threads, 4.3 GHz', cores: 6, threads: 12, score: 52, socket: 'LGA1200', releaseDate: '2020-05-27', history: '10th Gen Comet Lake. Excellent value for mid-range.' },
        { id: 'cpu7', name: 'Intel Core i5-10600K', brand: 'Intel', price: 259, specs: '6 Cores / 12 Threads, 4.8 GHz', cores: 6, threads: 12, score: 62, socket: 'LGA1200', releaseDate: '2020-05-27', history: '10th Gen K series. Unlocked for overclocking.' },
        { id: 'cpu8', name: 'Intel Core i7-10700K', brand: 'Intel', price: 379, specs: '8 Cores / 16 Threads, 5.1 GHz', cores: 8, threads: 16, score: 72, socket: 'LGA1200', releaseDate: '2020-05-27', history: '10th Gen flagship. Great for gaming and productivity.' },
        { id: 'cpu9', name: 'Intel Core i9-10900K', brand: 'Intel', price: 549, specs: '10 Cores / 20 Threads, 5.3 GHz', cores: 10, threads: 20, score: 82, socket: 'LGA1200', releaseDate: '2020-05-27', history: '10th Gen flagship with 10 cores. Ultimate enthusiast CPU.' },
        { id: 'cpu10', name: 'Intel Core i5-11400', brand: 'Intel', price: 179, specs: '6 Cores / 12 Threads, 4.4 GHz', cores: 6, threads: 12, score: 55, socket: 'LGA1200', releaseDate: '2021-03-16', history: '11th Gen Rocket Lake. New architecture with better single-core.' },
        { id: 'cpu11', name: 'Intel Core i5-11600K', brand: 'Intel', price: 269, specs: '6 Cores / 12 Threads, 4.9 GHz', cores: 6, threads: 12, score: 65, socket: 'LGA1200', releaseDate: '2021-03-16', history: '11th Gen mid-range. Good gaming performance.' },
        { id: 'cpu12', name: 'Intel Core i7-11700K', brand: 'Intel', price: 399, specs: '8 Cores / 16 Threads, 5.0 GHz', cores: 8, threads: 16, score: 75, socket: 'LGA1200', releaseDate: '2021-03-16', history: '11th Gen flagship. Strong multi-core performance.' },
        { id: 'cpu13', name: 'Intel Core i9-11900K', brand: 'Intel', price: 529, specs: '8 Cores / 16 Threads, 5.3 GHz', cores: 8, threads: 16, score: 80, socket: 'LGA1200', releaseDate: '2021-03-16', history: '11th Gen flagship. Last LGA1200 flagship.' },
        { id: 'cpu14', name: 'Intel Core i5-12400', brand: 'Intel', price: 189, specs: '6 Cores / 12 Threads, 4.4 GHz', cores: 6, threads: 12, score: 65, socket: 'LGA1700', releaseDate: '2022-01-04', history: '12th Gen Alder Lake. New hybrid architecture.' },
        { id: 'cpu15', name: 'Intel Core i5-12600K', brand: 'Intel', price: 279, specs: '10 Cores / 16 Threads, 4.9 GHz', cores: 10, threads: 16, score: 75, socket: 'LGA1700', releaseDate: '2022-01-04', history: '12th Gen K series. Great value performance.' },
        { id: 'cpu16', name: 'Intel Core i7-12700K', brand: 'Intel', price: 389, specs: '12 Cores / 20 Threads, 5.0 GHz', cores: 12, threads: 20, score: 85, socket: 'LGA1700', releaseDate: '2022-01-04', history: '12th Gen enthusiast. Excellent all-around.' },
        { id: 'cpu17', name: 'Intel Core i9-12900K', brand: 'Intel', price: 589, specs: '16 Cores / 24 Threads, 5.2 GHz', cores: 16, threads: 24, score: 95, socket: 'LGA1700', releaseDate: '2022-01-04', history: '12th Gen flagship. Best consumer CPU at launch.' },
        { id: 'cpu18', name: 'Intel Core i5-13400', brand: 'Intel', price: 219, specs: '10 Cores / 16 Threads, 4.6 GHz', cores: 10, threads: 16, score: 68, socket: 'LGA1700', releaseDate: '2023-01-03', history: '13th Gen Raptor Lake. Great mid-range value.' },
        { id: 'cpu19', name: 'Intel Core i5-13600K', brand: 'Intel', price: 319, specs: '14 Cores / 20 Threads, 5.1 GHz', cores: 14, threads: 20, score: 80, socket: 'LGA1700', releaseDate: '2022-10-20', history: '13th Gen best value. Beats older i9s in performance.' },
        { id: 'cpu20', name: 'Intel Core i7-13700K', brand: 'Intel', price: 409, specs: '16 Cores / 24 Threads, 5.4 GHz', cores: 16, threads: 24, score: 92, socket: 'LGA1700', releaseDate: '2022-10-20', history: '13th Gen flagship. Best gaming CPU for price.' },
        { id: 'cpu21', name: 'Intel Core i9-13900K', brand: 'Intel', price: 589, specs: '24 Cores / 32 Threads, 5.8 GHz', cores: 24, threads: 32, score: 100, socket: 'LGA1700', releaseDate: '2022-10-20', history: '13th Gen flagship. Ultimate productivity beast.' },
        // AMD CPUs - Oldest to Newest
        { id: 'cpu22', name: 'AMD Ryzen 3 3200G', brand: 'AMD', price: 79, specs: '4 Cores / 4 Threads, 4.0 GHz', cores: 4, threads: 4, score: 28, socket: 'AM4', releaseDate: '2019-07-07', history: 'Picasso APU. Integrated graphics for budget builds.' },
        { id: 'cpu23', name: 'AMD Ryzen 5 2600', brand: 'AMD', price: 119, specs: '6 Cores / 12 Threads, 3.9 GHz', cores: 6, threads: 12, score: 42, socket: 'AM4', releaseDate: '2018-04-19', history: 'Zen+ first gen. Popular budget gaming CPU.' },
        { id: 'cpu24', name: 'AMD Ryzen 5 2600X', brand: 'AMD', price: 149, specs: '6 Cores / 12 Threads, 4.2 GHz', cores: 6, threads: 12, score: 48, socket: 'AM4', releaseDate: '2018-04-19', history: 'Zen+ X series. Better clocks than 2600.' },
        { id: 'cpu25', name: 'AMD Ryzen 7 2700X', brand: 'AMD', price: 229, specs: '8 Cores / 16 Threads, 4.3 GHz', cores: 8, threads: 16, score: 58, socket: 'AM4', releaseDate: '2018-04-19', history: 'Zen+ flagship. Great for content creators.' },
        { id: 'cpu26', name: 'AMD Ryzen 5 3600', brand: 'AMD', price: 139, specs: '6 Cores / 12 Threads, 4.2 GHz', cores: 6, threads: 12, score: 55, socket: 'AM4', releaseDate: '2019-07-07', history: 'Zen 2 budget king. Revolutionized gaming.' },
        { id: 'cpu27', name: 'AMD Ryzen 5 3600X', brand: 'AMD', price: 169, specs: '6 Cores / 12 Threads, 4.4 GHz', cores: 6, threads: 12, score: 58, socket: 'AM4', releaseDate: '2019-07-07', history: 'Zen 2 X series. Slightly faster than 3600.' },
        { id: 'cpu28', name: 'AMD Ryzen 7 3700X', brand: 'AMD', price: 279, specs: '8 Cores / 16 Threads, 4.4 GHz', cores: 8, threads: 16, score: 70, socket: 'AM4', releaseDate: '2019-07-07', history: 'Zen 2 flagship. Excellent all-around.' },
        { id: 'cpu29', name: 'AMD Ryzen 9 3900X', brand: 'AMD', price: 399, specs: '12 Cores / 24 Threads, 4.6 GHz', cores: 12, threads: 24, score: 82, socket: 'AM4', releaseDate: '2019-07-07', history: 'First 12-core consumer CPU. Productivity beast.' },
        { id: 'cpu30', name: 'AMD Ryzen 9 3950X', brand: 'AMD', price: 749, specs: '16 Cores / 32 Threads, 4.7 GHz', cores: 16, threads: 32, score: 92, socket: 'AM4', releaseDate: '2019-11-25', history: 'First 16-core consumer CPU. Ultimate productivity.' },
        { id: 'cpu31', name: 'AMD Ryzen 5 5600X', brand: 'AMD', price: 149, specs: '6 Cores / 12 Threads, 4.6 GHz', cores: 6, threads: 12, score: 62, socket: 'AM4', releaseDate: '2020-11-05', history: 'Zen 3 gaming king. Best gaming CPU for years.' },
        { id: 'cpu32', name: 'AMD Ryzen 7 5800X', brand: 'AMD', price: 299, specs: '8 Cores / 16 Threads, 4.7 GHz', cores: 8, threads: 16, score: 75, socket: 'AM4', releaseDate: '2020-11-05', history: 'Zen 3 flagship. Great gaming and productivity.' },
        { id: 'cpu33', name: 'AMD Ryzen 9 5900X', brand: 'AMD', price: 449, specs: '12 Cores / 24 Threads, 4.8 GHz', cores: 12, threads: 24, score: 88, socket: 'AM4', releaseDate: '2020-11-05', history: 'Zen 3 enthusiast. Best all-around CPU.' },
        { id: 'cpu34', name: 'AMD Ryzen 9 5950X', brand: 'AMD', price: 699, specs: '16 Cores / 32 Threads, 4.9 GHz', cores: 16, threads: 32, score: 96, socket: 'AM4', releaseDate: '2020-11-05', history: 'Zen 3 flagship. Ultimate productivity champion.' },
        { id: 'cpu35', name: 'AMD Ryzen 5 5600', brand: 'AMD', price: 129, specs: '6 Cores / 12 Threads, 4.4 GHz', cores: 6, threads: 12, score: 58, socket: 'AM4', releaseDate: '2022-04-04', history: 'Zen 3 refresh. Cheapest Zen 3 CPU.' },
        { id: 'cpu36', name: 'AMD Ryzen 7 5700X', brand: 'AMD', price: 229, specs: '8 Cores / 16 Threads, 4.6 GHz', cores: 8, threads: 16, score: 70, socket: 'AM4', releaseDate: '2022-04-04', history: 'Zen 3 without iGPU. Great value 8-core.' },
        { id: 'cpu37', name: 'AMD Ryzen 5 7600', brand: 'AMD', price: 229, specs: '6 Cores / 12 Threads, 5.1 GHz', cores: 6, threads: 12, score: 72, socket: 'AM5', releaseDate: '2023-01-10', history: 'Zen 4 entry. Great budget AM5 option.' },
        { id: 'cpu38', name: 'AMD Ryzen 5 7600X', brand: 'AMD', price: 249, specs: '6 Cores / 12 Threads, 5.3 GHz', cores: 6, threads: 12, score: 75, socket: 'AM5', releaseDate: '2022-09-27', history: 'Zen 4 launch. First AM5 CPU.' },
        { id: 'cpu39', name: 'AMD Ryzen 7 7700X', brand: 'AMD', price: 349, specs: '8 Cores / 16 Threads, 5.4 GHz', cores: 8, threads: 16, score: 88, socket: 'AM5', releaseDate: '2022-09-27', history: 'Zen 4 gaming. Great mid-range option.' },
        { id: 'cpu40', name: 'AMD Ryzen 9 7900X', brand: 'AMD', price: 449, specs: '12 Cores / 24 Threads, 5.6 GHz', cores: 12, threads: 24, score: 92, socket: 'AM5', releaseDate: '2022-09-27', history: 'Zen 4 productivity. Strong multi-core.' },
        { id: 'cpu41', name: 'AMD Ryzen 9 7950X', brand: 'AMD', price: 699, specs: '16 Cores / 32 Threads, 5.7 GHz', cores: 16, threads: 32, score: 98, socket: 'AM5', releaseDate: '2022-09-27', history: 'Zen 4 flagship. Best consumer CPU.' },
        { id: 'cpu42', name: 'AMD Ryzen 5 7500F', brand: 'AMD', price: 179, specs: '6 Cores / 12 Threads, 5.0 GHz', cores: 6, threads: 12, score: 68, socket: 'AM5', releaseDate: '2023-10-09', history: 'Zen 4 budget king. Cheapest AM5 gaming CPU.' },
        { id: 'cpu43', name: 'AMD Ryzen 7 7800X3D', brand: 'AMD', price: 369, specs: '8 Cores / 16 Threads, 5.0 GHz', cores: 8, threads: 16, score: 95, socket: 'AM5', releaseDate: '2023-04-06', history: 'Gaming king. 3D V-cache for massive gaming boost.' },
        { id: 'cpu44', name: 'AMD Ryzen 9 7950X3D', brand: 'AMD', price: 699, specs: '16 Cores / 32 Threads, 5.7 GHz', cores: 16, threads: 32, score: 100, socket: 'AM5', releaseDate: '2023-04-06', history: 'Ultimate gaming. 3D V-cache with 16 cores.' }
    ],
    gpu: [
        // Ultra Budget GPUs ($40-120) - For PHP 10,000-15,000 builds
        { id: 'gpu0a', name: 'NVIDIA GT 1030', brand: 'NVIDIA', price: 65, specs: '2GB GDDR5', vram: 2, score: 12, releaseDate: '2017-05-14', history: 'Pascal budget. Basic gaming only.' },
        { id: 'gpu0b', name: 'AMD RX 550', brand: 'AMD', price: 79, specs: '4GB GDDR5', vram: 4, score: 15, releaseDate: '2017-04-20', history: 'Polaris budget. Entry-level gaming.' },
        { id: 'gpu0c', name: 'NVIDIA GTX 1050 Ti', brand: 'NVIDIA', price: 109, specs: '4GB GDDR5', vram: 4, score: 20, releaseDate: '2016-10-25', history: 'Pascal mid-range. Great 1080p entry.' },
        { id: 'gpu0d', name: 'AMD RX 560', brand: 'AMD', price: 99, specs: '4GB GDDR5', vram: 4, score: 18, releaseDate: '2017-05-09', history: 'Polaris refresh. Budget gaming.' },
        // NVIDIA GPUs - Oldest to Newest
        { id: 'gpu1', name: 'NVIDIA GTX 1650', brand: 'NVIDIA', price: 149, specs: '4GB GDDR5', vram: 4, score: 22, releaseDate: '2019-04-23', history: 'Turing budget card. Entry-level gaming.' },
        { id: 'gpu2', name: 'NVIDIA GTX 1660', brand: 'NVIDIA', price: 219, specs: '6GB GDDR5', vram: 6, score: 32, releaseDate: '2019-03-14', history: 'Turing mid-range. Great 1080p gaming.' },
        { id: 'gpu3', name: 'NVIDIA GTX 1660 Super', brand: 'NVIDIA', price: 229, specs: '6GB GDDR6', vram: 6, score: 35, releaseDate: '2019-10-29', history: 'Turing refresh. Better memory than 1660.' },
        { id: 'gpu4', name: 'NVIDIA GTX 1660 Ti', brand: 'NVIDIA', price: 279, specs: '6GB GDDR6', vram: 6, score: 38, releaseDate: '2019-02-22', history: 'Turing high-end. Strong 1080p performance.' },
        { id: 'gpu5', name: 'NVIDIA RTX 2060', brand: 'NVIDIA', price: 349, specs: '6GB GDDR6', vram: 6, score: 42, releaseDate: '2019-01-07', history: 'First affordable RTX. Ray tracing入门.' },
        { id: 'gpu6', name: 'NVIDIA RTX 2060 Super', brand: 'NVIDIA', price: 399, specs: '8GB GDDR6', vram: 8, score: 48, releaseDate: '2019-07-09', history: 'Super refresh. Better than base 2060.' },
        { id: 'gpu7', name: 'NVIDIA RTX 2070', brand: 'NVIDIA', price: 499, specs: '8GB GDDR6', vram: 8, score: 55, releaseDate: '2018-11-17', history: 'RTX mid-range. Good ray tracing performance.' },
        { id: 'gpu8', name: 'NVIDIA RTX 2070 Super', brand: 'NVIDIA', price: 499, specs: '8GB GDDR6', vram: 8, score: 58, releaseDate: '2019-07-09', history: 'Super refresh. Almost matches 2080.' },
        { id: 'gpu9', name: 'NVIDIA RTX 2080', brand: 'NVIDIA', price: 699, specs: '8GB GDDR6', vram: 8, score: 62, releaseDate: '2018-09-20', history: 'First RTX flagship. Great ray tracing.' },
        { id: 'gpu10', name: 'NVIDIA RTX 2080 Super', brand: 'NVIDIA', price: 699, specs: '8GB GDDR6', vram: 8, score: 65, releaseDate: '2019-07-09', history: 'Super refresh. Slightly faster than 2080.' },
        { id: 'gpu11', name: 'NVIDIA RTX 2080 Ti', brand: 'NVIDIA', price: 999, specs: '11GB GDDR6', vram: 11, score: 72, releaseDate: '2018-09-20', history: 'Turing flagship. Ultimate 20-series.' },
        { id: 'gpu12', name: 'NVIDIA RTX 3060', brand: 'NVIDIA', price: 329, specs: '12GB GDDR6', vram: 12, score: 55, releaseDate: '2021-02-25', history: 'Ampere mid-range. Great value 1080p/1440p.' },
        { id: 'gpu13', name: 'NVIDIA RTX 3060 Ti', brand: 'NVIDIA', price: 399, specs: '8GB GDDR6', vram: 8, score: 62, releaseDate: '2020-12-01', history: 'Ampere best value. Beats 2080 Super.' },
        { id: 'gpu14', name: 'NVIDIA RTX 3070', brand: 'NVIDIA', price: 499, specs: '8GB GDDR6', vram: 8, score: 72, releaseDate: '2020-10-29', history: 'Ampere high-end. Great 1440p gaming.' },
        { id: 'gpu15', name: 'NVIDIA RTX 3080', brand: 'NVIDIA', price: 699, specs: '10GB GDDR6X', vram: 10, score: 82, releaseDate: '2020-09-17', history: 'Ampere flagship. Revolutionary performance.' },
        { id: 'gpu16', name: 'NVIDIA RTX 3080 12GB', brand: 'NVIDIA', price: 799, specs: '12GB GDDR6X', vram: 12, score: 85, releaseDate: '2022-01-11', history: 'More VRAM version of 3080.' },
        { id: 'gpu17', name: 'NVIDIA RTX 3090', brand: 'NVIDIA', price: 1499, specs: '24GB GDDR6X', vram: 24, score: 90, releaseDate: '2020-09-24', history: 'Ampere flagship. Ultimate performance.' },
        { id: 'gpu18', name: 'NVIDIA RTX 4070', brand: 'NVIDIA', price: 599, specs: '12GB GDDR6X', vram: 12, score: 85, releaseDate: '2023-04-12', history: 'Ada mid-range. Great efficiency.' },
        { id: 'gpu19', name: 'NVIDIA RTX 4070 Super', brand: 'NVIDIA', price: 799, specs: '12GB GDDR6X', vram: 12, score: 90, releaseDate: '2024-01-08', history: 'Super refresh. Better than 4070.' },
        { id: 'gpu20', name: 'NVIDIA RTX 4070 Ti', brand: 'NVIDIA', price: 799, specs: '12GB GDDR6X', vram: 12, score: 92, releaseDate: '2023-01-05', history: 'Ada high-end. Great 1440p/4K.' },
        { id: 'gpu21', name: 'NVIDIA RTX 4070 Ti Super', brand: 'NVIDIA', price: 999, specs: '16GB GDDR6X', vram: 16, score: 95, releaseDate: '2024-01-08', history: 'Super refresh. More VRAM.' },
        { id: 'gpu22', name: 'NVIDIA RTX 4080', brand: 'NVIDIA', price: 1199, specs: '16GB GDDR6X', vram: 16, score: 95, releaseDate: '2022-11-16', history: 'Ada flagship. Great 4K gaming.' },
        { id: 'gpu23', name: 'NVIDIA RTX 4090', brand: 'NVIDIA', price: 1599, specs: '24GB GDDR6X', vram: 24, score: 100, releaseDate: '2022-10-12', history: 'Ada king. Ultimate 4K gaming.' },
        // AMD GPUs - Oldest to Newest
        { id: 'gpu24', name: 'AMD RX 5500 XT', brand: 'AMD', price: 169, specs: '8GB GDDR6', vram: 8, score: 28, releaseDate: '2019-10-07', history: 'Navi budget. Great 1080p entry.' },
        { id: 'gpu25', name: 'AMD RX 5600 XT', brand: 'AMD', price: 249, specs: '6GB GDDR6', vram: 6, score: 38, releaseDate: '2020-01-21', history: 'Navi mid-range. Strong 1080p/1440p.' },
        { id: 'gpu26', name: 'AMD RX 5700', brand: 'AMD', price: 269, specs: '8GB GDDR6', vram: 8, score: 42, releaseDate: '2019-07-07', history: 'Navi launch. Great value.' },
        { id: 'gpu27', name: 'AMD RX 5700 XT', brand: 'AMD', price: 349, specs: '8GB GDDR6', vram: 8, score: 48, releaseDate: '2019-07-07', history: 'Navi flagship. RTX 2070 competitor.' },
        { id: 'gpu28', name: 'AMD RX 6700 XT', brand: 'AMD', price: 299, specs: '12GB GDDR6', vram: 12, score: 52, releaseDate: '2021-03-03', history: 'RDNA 2 mid-range. Great 1440p.' },
        { id: 'gpu29', name: 'AMD RX 6800', brand: 'AMD', price: 579, specs: '16GB GDDR6', vram: 16, score: 68, releaseDate: '2020-11-18', history: 'RDNA 2 flagship. Great 1440p/4K.' },
        { id: 'gpu30', name: 'AMD RX 6800 XT', brand: 'AMD', price: 649, specs: '16GB GDDR6', vram: 16, score: 75, releaseDate: '2020-11-18', history: 'RDNA 2 high-end. RTX 3080 competitor.' },
        { id: 'gpu31', name: 'AMD RX 6900 XT', brand: 'AMD', price: 999, specs: '16GB GDDR6', vram: 16, score: 80, releaseDate: '2020-12-08', history: 'RDNA 2 flagship. Ultimate AMD.' },
        { id: 'gpu32', name: 'AMD RX 6950 XT', brand: 'AMD', price: 1099, specs: '16GB GDDR6', vram: 16, score: 82, releaseDate: '2022-05-10', history: 'RDNA 2 refresh. Faster than 6900 XT.' },
        { id: 'gpu33', name: 'AMD RX 7600', brand: 'AMD', price: 269, specs: '8GB GDDR6', vram: 8, score: 48, releaseDate: '2023-06-05', history: 'RDNA 3 budget. Great 1080p.' },
        { id: 'gpu34', name: 'AMD RX 7600 XT', brand: 'AMD', price: 329, specs: '16GB GDDR6', vram: 16, score: 55, releaseDate: '2024-01-08', history: 'RDNA 3 refresh. More VRAM.' },
        { id: 'gpu35', name: 'AMD RX 7700 XT', brand: 'AMD', price: 449, specs: '12GB GDDR6', vram: 12, score: 68, releaseDate: '2023-09-06', history: 'RDNA 3 mid-range. Great 1440p.' },
        { id: 'gpu36', name: 'AMD RX 7800 XT', brand: 'AMD', price: 499, specs: '16GB GDDR6', vram: 16, score: 75, releaseDate: '2023-09-06', history: 'RDNA 3 high-end. Great value.' },
        { id: 'gpu37', name: 'AMD RX 7900 GRE', brand: 'AMD', price: 549, specs: '16GB GDDR6', vram: 16, score: 78, releaseDate: '2024-02-27', history: 'Golden Refresh Edition. Great 4K.' },
        { id: 'gpu38', name: 'AMD RX 7900 XT', brand: 'AMD', price: 899, specs: '20GB GDDR6', vram: 20, score: 85, releaseDate: '2022-12-13', history: 'RDNA 3 flagship. Great 4K.' },
        { id: 'gpu39', name: 'AMD RX 7900 XTX', brand: 'AMD', price: 999, specs: '24GB GDDR6', vram: 24, score: 90, releaseDate: '2022-12-13', history: 'RDNA 3 king. Ultimate AMD.' }
    ],
    ram: [
        // Ultra Budget RAM ($15-30) - For PHP 10,000-15,000 builds
        { id: 'ram0a', name: 'Kingston 4GB DDR4 2400MHz', brand: 'Kingston', price: 18, specs: '1x4GB, CL17', capacity: 4, speed: 2400, score: 10, ramType: 'DDR4', releaseDate: '2015-01-01', history: 'Basic 4GB. Minimal memory.' },
        { id: 'ram0b', name: 'Corsair 4GB DDR4 2400MHz', brand: 'Corsair', price: 20, specs: '1x4GB, CL16', capacity: 4, speed: 2400, score: 10, ramType: 'DDR4', releaseDate: '2015-01-01', history: 'Entry-level 4GB.' },
        { id: 'ram0c', name: 'Kingston 8GB DDR4 2400MHz', brand: 'Kingston', price: 28, specs: '1x8GB, CL17', capacity: 8, speed: 2400, score: 15, ramType: 'DDR4', releaseDate: '2016-01-01', history: 'Budget 8GB. Basic gaming.' },
        { id: 'ram0d', name: 'Corsair 8GB DDR4 2400MHz', brand: 'Corsair', price: 30, specs: '1x8GB, CL16', capacity: 8, speed: 2400, score: 16, ramType: 'DDR4', releaseDate: '2016-01-01', history: 'Value 8GB. Good baseline.' },
        // DDR4 RAM - Oldest to Newest
        { id: 'ram1', name: 'Corsair 8GB DDR4 2400MHz', brand: 'Corsair', price: 35, specs: '1x8GB, CL14', capacity: 8, speed: 2400, score: 20, ramType: 'DDR4', releaseDate: '2015-01-01', history: 'Early DDR4. Basic entry-level memory.' },
        { id: 'ram2', name: 'Kingston 8GB DDR4 2666MHz', brand: 'Kingston', price: 39, specs: '1x8GB, CL16', capacity: 8, speed: 2666, score: 22, ramType: 'DDR4', releaseDate: '2017-01-01', history: 'Common budget DDR4. Decent entry option.' },
        { id: 'ram3', name: 'G.Skill 8GB DDR4 3000MHz', brand: 'G.Skill', price: 45, specs: '2x4GB, CL16', capacity: 8, speed: 3000, score: 28, ramType: 'DDR4', releaseDate: '2018-01-01', history: 'Aegis series. Popular budget gaming RAM.' },
        { id: 'ram4', name: 'Corsair 16GB DDR4 3000MHz', brand: 'Corsair', price: 69, specs: '2x8GB, CL15', capacity: 16, speed: 3000, score: 35, ramType: 'DDR4', releaseDate: '2018-06-01', history: 'Vengeance LPX. Classic gaming memory.' },
        { id: 'ram5', name: 'G.Skill 16GB DDR4 3200MHz', brand: 'G.Skill', price: 75, specs: '2x8GB, CL16', capacity: 16, speed: 3200, score: 40, ramType: 'DDR4', releaseDate: '2019-01-01', history: 'Trident Z. Premium RGB memory.' },
        { id: 'ram6', name: 'Kingston 16GB DDR4 3200MHz', brand: 'Kingston', price: 59, specs: '2x8GB, CL16', capacity: 16, speed: 3200, score: 38, ramType: 'DDR4', releaseDate: '2019-06-01', history: 'Fury Beast. Popular mid-range option.' },
        { id: 'ram7', name: 'Corsair 16GB DDR4 3200MHz', brand: 'Corsair', price: 59, specs: '2x8GB, CL16', capacity: 16, speed: 3200, score: 38, ramType: 'DDR4', releaseDate: '2019-01-01', history: 'Vengeance LPX. Reliable performance.' },
        { id: 'ram8', name: 'G.Skill 16GB DDR4 3600MHz', brand: 'G.Skill', price: 79, specs: '2x8GB, CL18', capacity: 16, speed: 3600, score: 45, ramType: 'DDR4', releaseDate: '2019-07-01', history: 'Trident Z Neo. Great for Ryzen.' },
        { id: 'ram9', name: 'Corsair 32GB DDR4 3200MHz', brand: 'Corsair', price: 99, specs: '2x16GB, CL16', capacity: 32, speed: 3200, score: 50, ramType: 'DDR4', releaseDate: '2020-01-01', history: 'Vengeance LPX 32GB. For larger workloads.' },
        { id: 'ram10', name: 'Kingston 32GB DDR4 3600MHz', brand: 'Kingston', price: 109, specs: '2x16GB, CL18', capacity: 32, speed: 3600, score: 55, ramType: 'DDR4', releaseDate: '2020-06-01', history: 'Fury Beast. Higher capacity option.' },
        { id: 'ram11', name: 'G.Skill 32GB DDR4 3600MHz', brand: 'G.Skill', price: 115, specs: '2x16GB, CL18', capacity: 32, speed: 3600, score: 58, ramType: 'DDR4', releaseDate: '2020-03-01', history: 'Trident Z. Premium 32GB kit.' },
        { id: 'ram12', name: 'Corsair 32GB DDR4 3600MHz', brand: 'Corsair', price: 99, specs: '2x16GB, CL18', capacity: 32, speed: 3600, score: 55, ramType: 'DDR4', releaseDate: '2020-01-01', history: 'Vengeance Pro. Good value 32GB.' },
        { id: 'ram13', name: 'G.Skill 32GB DDR4 4000MHz', brand: 'G.Skill', price: 139, specs: '2x16GB, CL18', capacity: 32, speed: 4000, score: 62, ramType: 'DDR4', releaseDate: '2021-01-01', history: 'Trident Z. High-speed DDR4.' },
        { id: 'ram14', name: 'Corsair 64GB DDR4 3200MHz', brand: 'Corsair', price: 179, specs: '4x16GB, CL16', capacity: 64, speed: 3200, score: 65, ramType: 'DDR4', releaseDate: '2021-06-01', history: 'Vengeance Pro. High capacity workstation.' },
        // DDR5 RAM - Oldest to Newest
        { id: 'ram15', name: 'Kingston 16GB DDR5 4800MHz', brand: 'Kingston', price: 89, specs: '2x8GB, CL40', capacity: 16, speed: 4800, score: 50, ramType: 'DDR5', releaseDate: '2021-11-01', history: 'First DDR5. Early adopter option.' },
        { id: 'ram16', name: 'Corsair 16GB DDR5 5200MHz', brand: 'Corsair', price: 99, specs: '2x8GB, CL38', capacity: 16, speed: 5200, score: 55, ramType: 'DDR5', releaseDate: '2022-01-01', history: 'Vengeance DDR5. Early DDR5 option.' },
        { id: 'ram17', name: 'G.Skill 32GB DDR5 5200MHz', brand: 'G.Skill', price: 149, specs: '2x16GB, CL38', capacity: 32, speed: 5200, score: 60, ramType: 'DDR5', releaseDate: '2022-01-01', history: 'Trident Z5. First DDR5 enthusiast RAM.' },
        { id: 'ram18', name: 'Kingston 32GB DDR5 5200MHz', brand: 'Kingston', price: 129, specs: '2x16GB, CL40', capacity: 32, speed: 5200, score: 58, ramType: 'DDR5', releaseDate: '2022-03-01', history: 'Fury Beast. More affordable DDR5.' },
        { id: 'ram19', name: 'Corsair 32GB DDR5 5600MHz', brand: 'Corsair', price: 139, specs: '2x16GB, CL36', capacity: 32, speed: 5600, score: 65, ramType: 'DDR5', releaseDate: '2022-05-01', history: 'Vengeance. Faster DDR5 option.' },
        { id: 'ram20', name: 'G.Skill 32GB DDR5 5600MHz', brand: 'G.Skill', price: 149, specs: '2x16GB, CL36', capacity: 32, speed: 5600, score: 68, ramType: 'DDR5', releaseDate: '2022-06-01', history: 'Trident Z5. Popular DDR5 choice.' },
        { id: 'ram21', name: 'Kingston 32GB DDR5 6000MHz', brand: 'Kingston', price: 139, specs: '2x16GB, CL36', capacity: 32, speed: 6000, score: 72, ramType: 'DDR5', releaseDate: '2022-10-01', history: 'Fury Beast. Great AMD DDR5.' },
        { id: 'ram22', name: 'Corsair 32GB DDR5 6000MHz', brand: 'Corsair', price: 149, specs: '2x16GB, CL36', capacity: 32, speed: 6000, score: 72, ramType: 'DDR5', releaseDate: '2022-09-01', history: 'Dominator Platinum. Premium DDR5.' },
        { id: 'ram23', name: 'G.Skill 32GB DDR5 6000MHz', brand: 'G.Skill', price: 129, specs: '2x16GB, CL30', capacity: 32, speed: 6000, score: 75, ramType: 'DDR5', releaseDate: '2022-10-01', history: 'Trident Z5. Best DDR5 value.' },
        { id: 'ram24', name: 'G.Skill 64GB DDR5 6000MHz', brand: 'G.Skill', price: 229, specs: '2x32GB, CL30', capacity: 64, speed: 6000, score: 80, ramType: 'DDR5', releaseDate: '2023-01-01', history: 'Trident Z5. High capacity DDR5.' },
        { id: 'ram25', name: 'Corsair 64GB DDR5 6000MHz', brand: 'Corsair', price: 249, specs: '2x32GB, CL36', capacity: 64, speed: 6000, score: 78, ramType: 'DDR5', releaseDate: '2023-03-01', history: 'Dominator. Premium 64GB kit.' },
        { id: 'ram26', name: 'Kingston 64GB DDR5 6400MHz', brand: 'Kingston', price: 239, specs: '2x32GB, CL32', capacity: 64, speed: 6400, score: 82, ramType: 'DDR5', releaseDate: '2023-06-01', history: 'Fury Beast. High-speed 64GB.' },
        { id: 'ram27', name: 'G.Skill 32GB DDR5 6400MHz', brand: 'G.Skill', price: 139, specs: '2x16GB, CL32', capacity: 32, speed: 6400, score: 78, ramType: 'DDR5', releaseDate: '2023-04-01', history: 'Trident Z5. Fast DDR5 for Intel.' },
        { id: 'ram28', name: 'Corsair 32GB DDR5 7200MHz', brand: 'Corsair', price: 179, specs: '2x16GB, CL34', capacity: 32, speed: 7200, score: 85, ramType: 'DDR5', releaseDate: '2023-09-01', history: 'Dominator. Ultra-fast DDR5.' },
        { id: 'ram29', name: 'G.Skill 48GB DDR5 7200MHz', brand: 'G.Skill', price: 169, specs: '2x24GB, CL34', capacity: 48, speed: 7200, score: 82, ramType: 'DDR5', releaseDate: '2024-01-01', history: 'Trident Z5. New 24GB capacity.' },
        { id: 'ram30', name: 'Corsair 48GB DDR5 7200MHz', brand: 'Corsair', price: 189, specs: '2x24GB, CL34', capacity: 48, speed: 7200, score: 84, ramType: 'DDR5', releaseDate: '2024-02-01', history: 'Dominator. Premium 48GB kit.' }
    ],
    storage: [
        // Ultra Budget Storage ($20-45) - For PHP 10,000-15,000 builds
        { id: 'storage0a', name: 'Kingston A400 120GB', brand: 'Kingston', price: 22, specs: 'SATA 3, up to 500MB/s', releaseDate: '2017-01-01', history: 'Budget SATA. OS only.' },
        { id: 'storage0b', name: 'WD Green 120GB', brand: 'Western Digital', price: 20, specs: 'SATA 3, up to 540MB/s', releaseDate: '2017-01-01', history: 'Entry-level SSD.' },
        { id: 'storage0c', name: 'Kingston A400 240GB', brand: 'Kingston', price: 28, specs: 'SATA 3, up to 500MB/s', releaseDate: '2017-01-01', history: 'Budget 240GB. Good value.' },
        { id: 'storage0d', name: 'WD Green 240GB', brand: 'Western Digital', price: 26, specs: 'SATA 3, up to 545MB/s', releaseDate: '2017-01-01', history: 'Affordable 240GB SSD.' },
        { id: 'storage0e', name: 'Seagate Barracuda 1TB', brand: 'Seagate', price: 35, specs: '7200RPM, SATA 3', releaseDate: '2016-01-01', history: 'HDD 1TB. Bulk storage.' },
        { id: 'storage0f', name: 'WD Blue 1TB', brand: 'Western Digital', price: 38, specs: '7200RPM, SATA 3', releaseDate: '2014-01-01', history: 'Classic HDD. Reliable.' },
        // SATA SSDs - Oldest to Newest
        { id: 'storage1', name: 'Samsung 860 EVO 250GB', brand: 'Samsung', price: 45, specs: 'SATA 3, up to 550MB/s', releaseDate: '2018-01-01', history: 'Classic SATA SSD. Reliable everyday performance.' },
        { id: 'storage2', name: 'Samsung 860 EVO 500GB', brand: 'Samsung', price: 65, specs: 'SATA 3, up to 550MB/s', releaseDate: '2018-01-01', history: '860 EVO 500GB. Good capacity for OS.' },
        { id: 'storage3', name: 'Samsung 860 EVO 1TB', brand: 'Samsung', price: 99, specs: 'SATA 3, up to 550MB/s', releaseDate: '2018-01-01', history: '860 EVO 1TB. Great SATA storage.' },
        { id: 'storage4', name: 'WD Blue 500GB SATA', brand: 'Western Digital', price: 49, specs: 'SATA 3, up to 560MB/s', releaseDate: '2019-01-01', history: 'WD Blue SATA. Budget-friendly option.' },
        { id: 'storage5', name: 'WD Blue 1TB SATA', brand: 'Western Digital', price: 79, specs: 'SATA 3, up to 560MB/s', releaseDate: '2019-01-01', history: 'WD Blue 1TB. Reliable budget storage.' },
        { id: 'storage6', name: 'Crucial MX500 500GB', brand: 'Crucial', price: 55, specs: 'SATA 3, up to 560MB/s', releaseDate: '2018-01-01', history: 'MX500 series. Popular budget SATA.' },
        { id: 'storage7', name: 'Crucial MX500 1TB', brand: 'Crucial', price: 85, specs: 'SATA 3, up to 560MB/s', releaseDate: '2018-01-01', history: 'MX500 1TB. Great value SATA SSD.' },
        { id: 'storage8', name: 'Samsung 870 QVO 1TB', brand: 'Samsung', price: 89, specs: 'SATA 3, up to 560MB/s', releaseDate: '2020-05-01', history: '870 QVO. QLC SATA with SLC cache.' },
        { id: 'storage9', name: 'Samsung 870 QVO 2TB', brand: 'Samsung', price: 139, specs: 'SATA 3, up to 560MB/s', releaseDate: '2020-05-01', history: '870 QVO 2TB. Affordable large SATA.' },
        // PCIe 3.0 NVMe - Oldest to Newest
        { id: 'storage10', name: 'Samsung 970 EVO 250GB', brand: 'Samsung', price: 59, specs: 'PCIe 3.0, up to 3400MB/s', releaseDate: '2018-04-01', history: 'First popular NVMe. Game changer.' },
        { id: 'storage11', name: 'Samsung 970 EVO 500GB', brand: 'Samsung', price: 79, specs: 'PCIe 3.0, up to 3500MB/s', releaseDate: '2018-04-01', history: '970 EVO 500GB. Great NVMe value.' },
        { id: 'storage12', name: 'Samsung 970 EVO 1TB', brand: 'Samsung', price: 129, specs: 'PCIe 3.0, up to 3500MB/s', releaseDate: '2018-04-01', history: '970 EVO 1TB. Most popular NVMe.' },
        { id: 'storage13', name: 'WD Blue SN550 250GB', brand: 'Western Digital', price: 39, specs: 'PCIe 3.0, up to 2400MB/s', releaseDate: '2020-01-01', history: 'Budget NVMe. Entry-level PCIe.' },
        { id: 'storage14', name: 'WD Blue SN550 500GB', brand: 'Western Digital', price: 55, specs: 'PCIe 3.0, up to 2600MB/s', releaseDate: '2020-01-01', history: 'SN550 500GB. Great budget NVMe.' },
        { id: 'storage15', name: 'WD Blue SN550 1TB', brand: 'Western Digital', price: 89, specs: 'PCIe 3.0, up to 2600MB/s', releaseDate: '2020-01-01', history: 'SN550 1TB. Best budget NVMe.' },
        { id: 'storage16', name: 'Crucial P2 500GB', brand: 'Crucial', price: 45, specs: 'PCIe 3.0, up to 2300MB/s', releaseDate: '2021-01-01', history: 'P2 series. Affordable NVMe.' },
        { id: 'storage17', name: 'Crucial P2 1TB', brand: 'Crucial', price: 69, specs: 'PCIe 3.0, up to 2400MB/s', releaseDate: '2021-01-01', history: 'P2 1TB. Great value NVMe.' },
        { id: 'storage18', name: 'Samsung 970 EVO Plus 1TB', brand: 'Samsung', price: 109, specs: 'PCIe 3.0, up to 3500MB/s', releaseDate: '2019-01-01', history: '970 EVO Plus. Improved 970 EVO.' },
        { id: 'storage19', name: 'Samsung 970 EVO Plus 2TB', brand: 'Samsung', price: 179, specs: 'PCIe 3.0, up to 3500MB/s', releaseDate: '2019-01-01', history: '970 EVO Plus 2TB. Large fast storage.' },
        // PCIe 4.0 NVMe - Oldest to Newest
        { id: 'storage20', name: 'Samsung 980 500GB', brand: 'Samsung', price: 59, specs: 'PCIe 4.0, up to 3100MB/s', releaseDate: '2021-03-01', history: 'First affordable PCIe 4.0.' },
        { id: 'storage21', name: 'Samsung 980 1TB', brand: 'Samsung', price: 99, specs: 'PCIe 4.0, up to 3500MB/s', releaseDate: '2021-03-01', history: '980 1TB. Popular budget PCIe 4.' },
        { id: 'storage22', name: 'WD Black SN750 500GB', brand: 'Western Digital', price: 69, specs: 'PCIe 3.0, up to 3470MB/s', releaseDate: '2019-02-01', history: 'SN750. High-performance NVMe.' },
        { id: 'storage23', name: 'WD Black SN750 1TB', brand: 'Western Digital', price: 119, specs: 'PCIe 3.0, up to 3470MB/s', releaseDate: '2019-02-01', history: 'SN750 1TB. Gaming-focused NVMe.' },
        { id: 'storage24', name: 'WD Black SN770 500GB', brand: 'Western Digital', price: 49, specs: 'PCIe 4.0, up to 4000MB/s', releaseDate: '2022-01-01', history: 'SN770. Budget PCIe 4.0.' },
        { id: 'storage25', name: 'WD Black SN770 1TB', brand: 'Western Digital', price: 79, specs: 'PCIe 4.0, up to 5150MB/s', releaseDate: '2022-01-01', history: 'SN770 1TB. Great value PCIe 4.' },
        { id: 'storage26', name: 'WD Black SN850 500GB', brand: 'Western Digital', price: 79, specs: 'PCIe 4.0, up to 7000MB/s', releaseDate: '2021-01-01', history: 'SN850. First PCIe 4.0 WD.' },
        { id: 'storage27', name: 'WD Black SN850 1TB', brand: 'Western Digital', price: 129, specs: 'PCIe 4.0, up to 7000MB/s', releaseDate: '2021-01-01', history: 'SN850 1TB. Premium PCIe 4.' },
        { id: 'storage28', name: 'WD Black SN850X 1TB', brand: 'Western Digital', price: 109, specs: 'PCIe 4.0, up to 7300MB/s', releaseDate: '2022-09-01', history: 'SN850X. Improved PCIe 4.0.' },
        { id: 'storage29', name: 'WD Black SN850X 2TB', brand: 'Western Digital', price: 179, specs: 'PCIe 4.0, up to 7300MB/s', releaseDate: '2022-09-01', history: 'SN850X 2TB. Large fast storage.' },
        { id: 'storage30', name: 'Samsung 990 Pro 1TB', brand: 'Samsung', price: 139, specs: 'PCIe 4.0, up to 7450MB/s', releaseDate: '2022-11-20', history: '990 Pro. Fastest PCIe 4.0.' },
        { id: 'storage31', name: 'Samsung 990 Pro 2TB', brand: 'Samsung', price: 229, specs: 'PCIe 4.0, up to 7450MB/s', releaseDate: '2022-11-20', history: '990 Pro 2TB. Ultimate PCIe 4.' },
        { id: 'storage32', name: 'Crucial P3 1TB', brand: 'Crucial', price: 69, specs: 'PCIe 3.0, up to 3500MB/s', releaseDate: '2022-10-01', history: 'P3. Budget PCIe 3.0 option.' },
        { id: 'storage33', name: 'Crucial P3 Plus 1TB', brand: 'Crucial', price: 79, specs: 'PCIe 4.0, up to 5000MB/s', releaseDate: '2022-09-01', history: 'P3 Plus. Affordable PCIe 4.' },
        { id: 'storage34', name: 'Crucial P5 Plus 1TB', brand: 'Crucial', price: 99, specs: 'PCIe 4.0, up to 6600MB/s', releaseDate: '2021-10-01', history: 'P5 Plus. Premium budget PCIe 4.' }
    ],
    motherboard: [
        // Ultra Budget Motherboards ($30-55) - For PHP 10,000-15,000 builds
        { id: 'mb0a', name: 'ASUS H310M-E', brand: 'ASUS', price: 45, specs: 'LGA1151, Micro-ATX, DDR4', socket: 'LGA1151', ramType: 'DDR4', releaseDate: '2018-02-01', history: 'Entry H310. Basic budget board.' },
        { id: 'mb0b', name: 'MSI H310M Pro-VD', brand: 'MSI', price: 40, specs: 'LGA1151, Micro-ATX, DDR4', socket: 'LGA1151', ramType: 'DDR4', releaseDate: '2018-02-01', history: 'Budget H310. Essential features.' },
        { id: 'mb0c', name: 'Gigabyte H310M DS2', brand: 'Gigabyte', price: 38, specs: 'LGA1151, Micro-ATX, DDR4', socket: 'LGA1151', ramType: 'DDR4', releaseDate: '2018-02-01', history: 'Cheapest Intel board.' },
        { id: 'mb0d', name: 'ASUS Prime A320M-K', brand: 'ASUS', price: 45, specs: 'AM4, Micro-ATX, DDR4', socket: 'AM4', ramType: 'DDR4', releaseDate: '2017-03-01', history: 'Entry A320. Budget AMD.' },
        { id: 'mb0e', name: 'MSI A320M Pro-VD', brand: 'MSI', price: 40, specs: 'AM4, Micro-ATX, DDR4', socket: 'AM4', ramType: 'DDR4', releaseDate: '2017-03-01', history: 'Budget A320. Basic option.' },
        { id: 'mb0f', name: 'Gigabyte A320M-S2H', brand: 'Gigabyte', price: 42, specs: 'AM4, Micro-ATX, DDR4', socket: 'AM4', ramType: 'DDR4', releaseDate: '2017-03-01', history: 'Popular A320. Great value.' },
        // Intel LGA1151 (8th/9th Gen)
        { id: 'mb1', name: 'ASUS Prime B360M-A', brand: 'ASUS', price: 79, specs: 'LGA1151, Micro-ATX, DDR4', socket: 'LGA1151', ramType: 'DDR4', releaseDate: '2018-04-01', history: 'Budget B360. Good entry option.' },
        { id: 'mb2', name: 'MSI B360 Gaming Plus', brand: 'MSI', price: 89, specs: 'LGA1151, ATX, DDR4', socket: 'LGA1151', ramType: 'DDR4', releaseDate: '2018-04-01', history: 'Gaming B360. Budget gaming board.' },
        { id: 'mb3', name: 'Gigabyte B365M DS3H', brand: 'Gigabyte', price: 69, specs: 'LGA1151, Micro-ATX, DDR4', socket: 'LGA1151', ramType: 'DDR4', releaseDate: '2018-10-01', history: 'Budget micro-ATX. Basic option.' },
        { id: 'mb4', name: 'ASUS ROG Strix Z390-E', brand: 'ASUS', price: 219, specs: 'LGA1151, ATX, DDR4', socket: 'LGA1151', ramType: 'DDR4', releaseDate: '2018-10-01', history: 'Z390 gaming flagship. Premium features.' },
        { id: 'mb5', name: 'MSI MEG Z390 Ace', brand: 'MSI', price: 249, specs: 'LGA1151, ATX, DDR4', socket: 'LGA1151', ramType: 'DDR4', releaseDate: '2018-10-01', history: 'Z390 enthusiast. High-end features.' },
        // Intel LGA1200 (10th/11th Gen)
        { id: 'mb6', name: 'ASUS Prime B460M-A', brand: 'ASUS', price: 89, specs: 'LGA1200, Micro-ATX, DDR4', socket: 'LGA1200', ramType: 'DDR4', releaseDate: '2020-05-01', history: 'Budget B460. 10th Gen entry.' },
        { id: 'mb7', name: 'MSI B460M Gaming Plus', brand: 'MSI', price: 79, specs: 'LGA1200, Micro-ATX, DDR4', socket: 'LGA1200', ramType: 'DDR4', releaseDate: '2020-05-01', history: 'Budget micro-ATX. Good value.' },
        { id: 'mb8', name: 'Gigabyte B560M DS3H', brand: 'Gigabyte', price: 85, specs: 'LGA1200, Micro-ATX, DDR4', socket: 'LGA1200', ramType: 'DDR4', releaseDate: '2021-03-01', history: 'B560 with memory support. Better value.' },
        { id: 'mb9', name: 'ASUS TUF Gaming Z490-Plus', brand: 'ASUS', price: 169, specs: 'LGA1200, ATX, DDR4', socket: 'LGA1200', ramType: 'DDR4', releaseDate: '2020-05-01', history: 'TUF gaming. Durable choice.' },
        { id: 'mb10', name: 'MSI MAG Z490 Tomahawk', brand: 'MSI', price: 189, specs: 'LGA1200, ATX, DDR4', socket: 'LGA1200', ramType: 'DDR4', releaseDate: '2020-05-01', history: 'Tomahawk. Best value Z490.' },
        { id: 'mb11', name: 'ASUS ROG Strix Z490-E', brand: 'ASUS', price: 279, specs: 'LGA1200, ATX, DDR4', socket: 'LGA1200', ramType: 'DDR4', releaseDate: '2020-05-01', history: 'ROG Strix Z490. Premium gaming.' },
        { id: 'mb12', name: 'MSI MEG Z490 Ace', brand: 'MSI', price: 349, specs: 'LGA1200, ATX, DDR4', socket: 'LGA1200', ramType: 'DDR4', releaseDate: '2020-05-01', history: 'MEG Z490. Flagship 10th Gen.' },
        // Intel LGA1700 (12th/13th Gen)
        { id: 'mb13', name: 'ASUS Prime B660M-A', brand: 'ASUS', price: 119, specs: 'LGA1700, Micro-ATX, DDR4', socket: 'LGA1700', ramType: 'DDR4', releaseDate: '2022-01-01', history: 'Budget B660. DDR4 option.' },
        { id: 'mb14', name: 'MSI MAG B660 Tomahawk', brand: 'MSI', price: 169, specs: 'LGA1700, ATX, DDR4', socket: 'LGA1700', ramType: 'DDR4', releaseDate: '2022-01-01', history: 'Tomahawk B660. Great value.' },
        { id: 'mb15', name: 'Gigabyte B660M DS3H', brand: 'Gigabyte', price: 99, specs: 'LGA1700, Micro-ATX, DDR4', socket: 'LGA1700', ramType: 'DDR4', releaseDate: '2022-01-01', history: 'Budget B660 micro-ATX.' },
        { id: 'mb16', name: 'ASUS TUF Gaming Z690-Plus', brand: 'ASUS', price: 229, specs: 'LGA1700, ATX, DDR4', socket: 'LGA1700', ramType: 'DDR4', releaseDate: '2022-01-01', history: 'TUF Z690. Durable gaming.' },
        { id: 'mb17', name: 'MSI MAG Z690 Tomahawk', brand: 'MSI', price: 249, specs: 'LGA1700, ATX, DDR4', socket: 'LGA1700', ramType: 'DDR4', releaseDate: '2022-01-01', history: 'Tomahawk Z690. Popular choice.' },
        { id: 'mb18', name: 'ASUS ROG Strix Z690-E', brand: 'ASUS', price: 399, specs: 'LGA1700, ATX, DDR5', socket: 'LGA1700', ramType: 'DDR5', releaseDate: '2022-01-01', history: 'ROG Strix Z690. Premium gaming.' },
        { id: 'mb19', name: 'MSI MEG Z690 Ace', brand: 'MSI', price: 399, specs: 'LGA1700, E-ATX, DDR5', socket: 'LGA1700', ramType: 'DDR5', releaseDate: '2022-01-01', history: 'MEG Z690. Flagship 12th Gen.' },
        // AMD AM4
        { id: 'mb20', name: 'ASUS Prime B450M-A', brand: 'ASUS', price: 59, specs: 'AM4, Micro-ATX, DDR4', socket: 'AM4', ramType: 'DDR4', releaseDate: '2018-07-01', history: 'Budget AM4. Entry option.' },
        { id: 'mb21', name: 'MSI B450M Gaming Plus', brand: 'MSI', price: 69, specs: 'AM4, Micro-ATX, DDR4', socket: 'AM4', ramType: 'DDR4', releaseDate: '2018-07-01', history: 'Budget B450. Good value.' },
        { id: 'mb22', name: 'Gigabyte B450M DS3H', brand: 'Gigabyte', price: 55, specs: 'AM4, Micro-ATX, DDR4', socket: 'AM4', ramType: 'DDR4', releaseDate: '2018-09-01', history: 'Cheapest AM4. Basic option.' },
        { id: 'mb23', name: 'ASUS ROG Strix B450-F', brand: 'ASUS', price: 119, specs: 'AM4, ATX, DDR4', socket: 'AM4', ramType: 'DDR4', releaseDate: '2018-07-01', history: 'Strix B450. Gaming mid-range.' },
        { id: 'mb24', name: 'MSI B450 Tomahawk', brand: 'MSI', price: 99, specs: 'AM4, ATX, DDR4', socket: 'AM4', ramType: 'DDR4', releaseDate: '2018-08-01', history: 'Tomahawk B450. Classic choice.' },
        { id: 'mb25', name: 'ASUS ROG Strix B550-F', brand: 'ASUS', price: 169, specs: 'AM4, ATX, DDR4', socket: 'AM4', ramType: 'DDR4', releaseDate: '2020-06-16', history: 'B550 gaming. Popular choice.' },
        { id: 'mb26', name: 'MSI MAG B550 Tomahawk', brand: 'MSI', price: 149, specs: 'AM4, ATX, DDR4', socket: 'AM4', ramType: 'DDR4', releaseDate: '2020-06-16', history: 'Tomahawk B550. Best value.' },
        { id: 'mb27', name: 'Gigabyte B550 Aorus Elite', brand: 'Gigabyte', price: 139, specs: 'AM4, ATX, DDR4', socket: 'AM4', ramType: 'DDR4', releaseDate: '2020-06-16', history: 'Aorus B550. Good features.' },
        { id: 'mb28', name: 'ASUS TUF Gaming B550-Plus', brand: 'ASUS', price: 159, specs: 'AM4, ATX, DDR4', socket: 'AM4', ramType: 'DDR4', releaseDate: '2020-06-16', history: 'TUF B550. Durable choice.' },
        { id: 'mb29', name: 'MSI MEG B550 Unify', brand: 'MSI', price: 249, specs: 'AM4, ATX, DDR4', socket: 'AM4', ramType: 'DDR4', releaseDate: '2020-09-01', history: 'MEG B550. No-nonsense flagship.' },
        { id: 'mb30', name: 'ASUS ROG Crosshair VIII Hero', brand: 'ASUS', price: 399, specs: 'AM4, ATX, DDR4', socket: 'AM4', ramType: 'DDR4', releaseDate: '2019-07-07', history: 'Crosshair VIII. X570 flagship.' },
        // AMD AM5
        { id: 'mb31', name: 'ASUS Prime B650M-A', brand: 'ASUS', price: 139, specs: 'AM5, Micro-ATX, DDR5', socket: 'AM5', ramType: 'DDR5', releaseDate: '2022-09-27', history: 'Budget AM5. Entry DDR5.' },
        { id: 'mb32', name: 'MSI MAG B650 Tomahawk', brand: 'MSI', price: 199, specs: 'AM5, ATX, DDR5', socket: 'AM5', ramType: 'DDR5', releaseDate: '2022-10-10', history: 'Tomahawk AM5. Best value.' },
        { id: 'mb33', name: 'Gigabyte B650 Aorus Elite', brand: 'Gigabyte', price: 189, specs: 'AM5, ATX, DDR5', socket: 'AM5', ramType: 'DDR5', releaseDate: '2022-10-04', history: 'Aorus B650. Good features.' },
        { id: 'mb34', name: 'ASUS TUF Gaming B650-Plus', brand: 'ASUS', price: 209, specs: 'AM5, ATX, DDR5', socket: 'AM5', ramType: 'DDR5', releaseDate: '2022-10-01', history: 'TUF AM5. Durable choice.' },
        { id: 'mb35', name: 'ASUS ROG Strix B650E-E', brand: 'ASUS', price: 299, specs: 'AM5, ATX, DDR5', socket: 'AM5', ramType: 'DDR5', releaseDate: '2022-10-01', history: 'Strix B650E. Gaming premium.' },
        { id: 'mb36', name: 'MSI MEG X670E Ace', brand: 'MSI', price: 449, specs: 'AM5, E-ATX, DDR5', socket: 'AM5', ramType: 'DDR5', releaseDate: '2022-09-27', history: 'MEG X670E. Flagship AM5.' },
        { id: 'mb37', name: 'ASUS ROG Crosshair X670E Hero', brand: 'ASUS', price: 499, specs: 'AM5, ATX, DDR5', socket: 'AM5', ramType: 'DDR5', releaseDate: '2022-09-27', history: 'Crosshair X670E. Ultimate AM5.' }
    ],
    psu: [
        // Ultra Budget PSU ($20-35) - For PHP 10,000-15,000 builds
        { id: 'psu0a', name: 'Corsair VS350', brand: 'Corsair', price: 25, specs: '350W 80+ White', wattage: 350, releaseDate: '2017-01-01', history: 'Entry 350W. Basic power.' },
        { id: 'psu0b', name: 'EVGA 400W', brand: 'EVGA', price: 22, specs: '400W 80+ White', wattage: 400, releaseDate: '2016-01-01', history: 'Budget 400W. Essential PSU.' },
        { id: 'psu0c', name: 'Thermaltake 400W', brand: 'Thermaltake', price: 24, specs: '400W 80+ White', wattage: 400, releaseDate: '2016-01-01', history: 'Entry-level 400W.' },
        { id: 'psu0d', name: 'Corsair VS450', brand: 'Corsair', price: 30, specs: '450W 80+ White', wattage: 450, releaseDate: '2017-01-01', history: 'Budget 450W. Basic gaming.' },
        { id: 'psu0e', name: 'EVGA 450W', brand: 'EVGA', price: 28, specs: '450W 80+ Bronze', wattage: 450, releaseDate: '2018-01-01', history: 'Economy 450W.' },
        // 450W-550W (Entry)
        { id: 'psu1', name: 'EVGA 450 BT', brand: 'EVGA', price: 39, specs: '450W 80+ Bronze', wattage: 450, releaseDate: '2019-01-01', history: 'Budget 450W. Basic entry.' },
        { id: 'psu2', name: 'Corsair CV450', brand: 'Corsair', price: 35, specs: '450W 80+ Bronze', wattage: 450, releaseDate: '2019-01-01', history: 'CV series. Entry-level power.' },
        { id: 'psu3', name: 'Thermaltake 500W', brand: 'Thermaltake', price: 39, specs: '500W 80+ White', wattage: 500, releaseDate: '2018-01-01', history: 'Budget 500W. Basic option.' },
        { id: 'psu4', name: 'Corsair CV550', brand: 'Corsair', price: 45, specs: '550W 80+ Bronze', wattage: 550, releaseDate: '2019-01-01', history: 'CV 550W. Entry gaming.' },
        // 650W (Mid-range)
        { id: 'psu5', name: 'EVGA 650 WQA', brand: 'EVGA', price: 59, specs: '650W 80+ Bronze', wattage: 650, releaseDate: '2019-01-01', history: 'Budget 650W. Good value.' },
        { id: 'psu6', name: 'Corsair RM650x', brand: 'Corsair', price: 109, specs: '650W 80+ Gold, Fully Modular', wattage: 650, releaseDate: '2018-01-01', history: 'RM series. Popular choice.' },
        { id: 'psu7', name: 'Seasonic S12III 650W', brand: 'Seasonic', price: 69, specs: '650W 80+ Bronze', wattage: 650, releaseDate: '2019-01-01', history: 'S12III. Budget Seasonic.' },
        { id: 'psu8', name: 'EVGA SuperNOVA 650 G5', brand: 'EVGA', price: 89, specs: '650W 80+ Gold, Fully Modular', wattage: 650, releaseDate: '2019-09-01', history: 'SuperNOVA G5. Great value.' },
        { id: 'psu9', name: 'Corsair RM650x (2023)', brand: 'Corsair', price: 99, specs: '650W 80+ Gold, Fully Modular', wattage: 650, releaseDate: '2023-01-01', history: 'Updated RM650x. Better efficiency.' },
        { id: 'psu10', name: 'be quiet! Pure Power 11 650W', brand: 'be quiet!', price: 89, specs: '650W 80+ Gold, Fully Modular', wattage: 650, releaseDate: '2019-01-01', history: 'Pure Power 11. Quiet choice.' },
        { id: 'psu11', name: 'NZXT C650', brand: 'NZXT', price: 89, specs: '650W 80+ Gold, Fully Modular', wattage: 650, releaseDate: '2020-01-01', history: 'NZXT C-series. CAM enabled.' },
        // 750W (High-end)
        { id: 'psu12', name: 'Corsair RM750x', brand: 'Corsair', price: 139, specs: '750W 80+ Gold, Fully Modular', wattage: 750, releaseDate: '2018-01-01', history: 'RM750x. Popular 750W.' },
        { id: 'psu13', name: 'EVGA SuperNOVA 750 G7', brand: 'EVGA', price: 119, specs: '750W 80+ Gold, Fully Modular', wattage: 750, releaseDate: '2020-01-01', history: 'SuperNOVA G7. High efficiency.' },
        { id: 'psu14', name: 'Seasonic Focus GX-750', brand: 'Seasonic', price: 109, specs: '750W 80+ Gold, Fully Modular', wattage: 750, releaseDate: '2019-03-01', history: 'Focus GX. Best seller.' },
        { id: 'psu15', name: 'be quiet! Dark Power 750W', brand: 'be quiet!', price: 149, specs: '750W 80+ Gold, Fully Modular', wattage: 750, releaseDate: '2020-06-01', history: 'Dark Power. Premium quiet.' },
        { id: 'psu16', name: 'Corsair HX750', brand: 'Corsair', price: 159, specs: '750W 80+ Platinum, Fully Modular', wattage: 750, releaseDate: '2020-09-01', history: 'HX series. Platinum efficiency.' },
        { id: 'psu17', name: 'NZXT C750', brand: 'NZXT', price: 109, specs: '750W 80+ Gold, Fully Modular', wattage: 750, releaseDate: '2020-01-01', history: 'NZXT C750. Modern design.' },
        // 850W (Enthusiast)
        { id: 'psu18', name: 'Corsair RM850x', brand: 'Corsair', price: 169, specs: '850W 80+ Gold, Fully Modular', wattage: 850, releaseDate: '2018-01-01', history: 'RM850x. Popular choice.' },
        { id: 'psu19', name: 'EVGA SuperNOVA 850 G7', brand: 'EVGA', price: 149, specs: '850W 80+ Gold, Fully Modular', wattage: 850, releaseDate: '2020-01-01', history: 'SuperNOVA 850. Great value.' },
        { id: 'psu20', name: 'Seasonic Focus GX-850', brand: 'Seasonic', price: 149, specs: '850W 80+ Gold, Fully Modular', wattage: 850, releaseDate: '2019-03-01', history: 'Focus GX-850. Best 850W.' },
        { id: 'psu21', name: 'be quiet! Dark Power 850W', brand: 'be quiet!', price: 179, specs: '850W 80+ Titanium, Fully Modular', wattage: 850, releaseDate: '2020-06-01', history: 'Dark Power 850. Premium.' },
        { id: 'psu22', name: 'Corsair HX850', brand: 'Corsair', price: 189, specs: '850W 80+ Platinum, Fully Modular', wattage: 850, releaseDate: '2020-09-01', history: 'HX850. Platinum efficiency.' },
        { id: 'psu23', name: 'NZXT C850', brand: 'NZXT', price: 139, specs: '850W 80+ Gold, Fully Modular', wattage: 850, releaseDate: '2020-01-01', history: 'NZXT C850. Clean design.' },
        // 1000W+ (Extreme)
        { id: 'psu24', name: 'Corsair RM1000x', brand: 'Corsair', price: 229, specs: '1000W 80+ Gold, Fully Modular', wattage: 1000, releaseDate: '2018-01-01', history: 'RM1000x. Popular 1000W.' },
        { id: 'psu25', name: 'EVGA SuperNOVA 1000 G7', brand: 'EVGA', price: 199, specs: '1000W 80+ Gold, Fully Modular', wattage: 1000, releaseDate: '2020-01-01', history: 'SuperNOVA 1000. Great value.' },
        { id: 'psu26', name: 'Seasonic Focus GX-1000', brand: 'Seasonic', price: 189, specs: '1000W 80+ Gold, Fully Modular', wattage: 1000, releaseDate: '2019-03-01', history: 'Focus GX-1000. Reliable.' },
        { id: 'psu27', name: 'Corsair HX1000', brand: 'Corsair', price: 249, specs: '1000W 80+ Platinum, Fully Modular', wattage: 1000, releaseDate: '2020-09-01', history: 'HX1000. Platinum flagship.' },
        { id: 'psu28', name: 'be quiet! Dark Power 1000W', brand: 'be quiet!', price: 249, specs: '1000W 80+ Titanium, Fully Modular', wattage: 1000, releaseDate: '2020-06-01', history: 'Dark Power 1000. Premium.' },
        { id: 'psu29', name: 'Seasonic PRIME TX-1000', brand: 'Seasonic', price: 399, specs: '1000W 80+ Titanium, Fully Modular', wattage: 1000, releaseDate: '2022-01-01', history: 'PRIME TX. Ultimate efficiency.' },
        { id: 'psu30', name: 'Corsair AX1600i', brand: 'Corsair', price: 349, specs: '1600W 80+ Titanium, Fully Modular', wattage: 1600, releaseDate: '2018-01-01', history: 'AX1600i. Digital flagship.' }
    ]
};

// Category Icons
const CATEGORY_ICONS = {
    cpu: '<path d="M6 9a6 6 0 1 1 12 0A6 6 0 0 1 6 9Z"/><path d="M6 3v4"/><path d="M18 3v4"/><path d="M12 3v4"/><path d="M6 21v-4"/><path d="M18 21v-4"/><path d="M12 21v-4"/>',
    gpu: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 12h.01"/><path d="M10 12h.01"/><path d="M14 12h.01"/><path d="M18 12h.01"/>',
    ram: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10v4"/><path d="M10 10v4"/><path d="M14 10v4"/><path d="M18 10v4"/>',
    storage: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h.01"/><path d="M7 12h10"/><path d="M7 16h4"/>',
    motherboard: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6"/><path d="M9 13h6"/><path d="M9 17h4"/><circle cx="7" cy="7" r="1"/>',
    psu: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>'
};

// Part Categories
const CATEGORIES = [
    { key: 'cpu', label: 'Processor', icon: CATEGORY_ICONS.cpu },
    { key: 'gpu', label: 'Graphics Card', icon: CATEGORY_ICONS.gpu },
    { key: 'ram', label: 'Memory (RAM)', icon: CATEGORY_ICONS.ram },
    { key: 'storage', label: 'Storage', icon: CATEGORY_ICONS.storage },
    { key: 'motherboard', label: 'Motherboard', icon: CATEGORY_ICONS.motherboard },
    { key: 'psu', label: 'Power Supply', icon: CATEGORY_ICONS.psu }
];

// Default Build - starts empty, user selects parts
const DEFAULT_BUILD = {
    cpu: null,
    gpu: null,
    ram: null,
    storage: null,
    motherboard: null,
    psu: null
};

const BUILD_STORAGE_KEY = 'pcstresstest.currentBuild.v1';
const BUILD_HISTORY_KEY = 'pcstresstest.buildHistory.v1';
const MAX_BUILD_HISTORY = 50; // Maximum number of builds to store

// ========================================
// THEME TOGGLE FUNCTIONALITY
// ========================================
const THEME_STORAGE_KEY = 'pcstresstest.theme.v1';

// DOM Elements
const themeToggleBtn = document.getElementById('themeToggle');

// Function to apply the theme
function applyTheme(isLightMode) {
    if (isLightMode) {
        document.documentElement.classList.add('light-mode');
    } else {
        document.documentElement.classList.remove('light-mode');
    }
}

// Function to get the saved theme preference
function getSavedTheme() {
    try {
        const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
        if (savedTheme !== null) {
            return savedTheme === 'light';
        }
    } catch (e) {
        // localStorage not available
    }
    // Default to light mode (dark mode as default per requirements - but let me check)
    // Actually, the requirement says "Default mode should be Light Mode"
    return true; // Default to light mode
}

// Function to save theme preference
function saveTheme(isLightMode) {
    try {
        localStorage.setItem(THEME_STORAGE_KEY, isLightMode ? 'light' : 'dark');
    } catch (e) {
        // localStorage not available or quota exceeded
    }
}

// Toggle theme function
function toggleTheme() {
    const isCurrentlyLight = document.documentElement.classList.contains('light-mode');
    const newIsLight = !isCurrentlyLight;
    applyTheme(newIsLight);
    saveTheme(newIsLight);
}

// Initialize theme on page load
function initTheme() {
    const isLightMode = getSavedTheme();
    applyTheme(isLightMode);
}

// Add event listener for theme toggle button
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
}

// Initialize theme immediately
initTheme();

// ========================================
// END THEME TOGGLE FUNCTIONALITY
// ========================================

function saveBuildToStorage() {
    try {
        localStorage.setItem(BUILD_STORAGE_KEY, JSON.stringify(currentBuild));
    } catch (e) {
        // ignore storage errors (private mode/quota)
    }
}

// ========================================
// BUILD HISTORY FUNCTIONALITY
// ========================================

// Generate unique ID for builds
function generateBuildId() {
    return 'build_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Get build summary for display
function getBuildSummary(build) {
    const parts = [];
    let totalPrice = 0;
    
    CATEGORIES.forEach(cat => {
        const part = build[cat.key];
        if (part && part.name) {
            parts.push(part.name);
            totalPrice += part.price || 0;
        }
    });
    
    return {
        parts: parts,
        totalPrice: totalPrice,
        partsCount: parts.length
    };
}

// Check if build is empty (no parts selected)
function isBuildEmpty(build) {
    let hasParts = false;
    CATEGORIES.forEach(cat => {
        if (build[cat.key] && build[cat.key].name) {
            hasParts = true;
        }
    });
    return !hasParts;
}

// Load build history from localStorage with error handling
function loadBuildHistory() {
    try {
        const raw = localStorage.getItem(BUILD_HISTORY_KEY);
        if (!raw) return [];
        
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) {
            // Corrupted data - reset to empty array
            console.warn('Corrupted build history data, resetting...');
            localStorage.setItem(BUILD_HISTORY_KEY, JSON.stringify([]));
            return [];
        }
        
        // Validate each build entry
        return parsed.filter(build => {
            return build && build.id && build.timestamp && typeof build.build === 'object';
        });
    } catch (e) {
        console.error('Error loading build history:', e);
        // Clear corrupted data
        try {
            localStorage.setItem(BUILD_HISTORY_KEY, JSON.stringify([]));
        } catch (e2) {
            // Ignore - can't clear
        }
        return [];
    }
}

// Save build history to localStorage with error handling
function saveBuildHistory(history) {
    try {
        // Check storage quota
        const data = JSON.stringify(history);
        if (data.length > 4 * 1024 * 1024) { // 4MB limit
            throw new Error('Storage quota exceeded');
        }
        localStorage.setItem(BUILD_HISTORY_KEY, data);
        return true;
    } catch (e) {
        console.error('Error saving build history:', e);
        return false;
    }
}

// Save current build to history
function saveBuildToHistory() {
    // Check for empty build
    if (isBuildEmpty(currentBuild)) {
        showNotification('Cannot save empty build. Please select at least one component.', 'warning');
        return false;
    }
    
    // Check storage quota
    try {
        JSON.stringify(currentBuild);
    } catch (e) {
        showNotification('Build data too large to save.', 'error');
        return false;
    }
    
    const history = loadBuildHistory();
    
    // Create build entry with unique ID and timestamp
    const buildEntry = {
        id: generateBuildId(),
        timestamp: new Date().toISOString(),
        build: { ...currentBuild },
        summary: getBuildSummary(currentBuild)
    };
    
    // Add to beginning of array (most recent first)
    history.unshift(buildEntry);
    
    // Limit history size
    if (history.length > MAX_BUILD_HISTORY) {
        history.splice(MAX_BUILD_HISTORY);
    }
    
    if (saveBuildHistory(history)) {
        showNotification('Build saved to history successfully!', 'success');
        return true;
    } else {
        showNotification('Failed to save build. Storage may be full.', 'error');
        return false;
    }
}

// Delete a build from history
function deleteBuildFromHistory(buildId) {
    const history = loadBuildHistory();
    const index = history.findIndex(b => b.id === buildId);
    
    if (index === -1) {
        showNotification('Build not found in history.', 'warning');
        return false;
    }
    
    history.splice(index, 1);
    
    if (saveBuildHistory(history)) {
        showNotification('Build deleted from history.', 'success');
        renderBuildHistoryList();
        return true;
    } else {
        showNotification('Failed to delete build.', 'error');
        return false;
    }
}

// Export build to PDF - show preview first
let currentExportBuildId = null;

function exportBuildToPDF(buildId) {
    try {
        currentExportBuildId = buildId;
        
        const history = loadBuildHistory();
        const buildEntry = history.find(b => b.id === buildId);
        
        if (!buildEntry) {
            showNotification('Build not found.', 'error');
            return;
        }
        
        // Get build data
        const build = buildEntry.build;
        
        // Prepare table data
        let tableRows = '';
        let totalPrice = 0;
        
        CATEGORIES.forEach(cat => {
            const part = build[cat.key];
            if (part && part.name) {
                const price = part.price || 0;
                const priceInPhp = price * USD_TO_PHP;
                totalPrice += priceInPhp;
                const catLabel = cat.label || cat.key;
                tableRows += '<tr><td>1</td><td>' + catLabel + '</td><td>' + part.name + '</td><td class="price-col">PHP ' + priceInPhp.toLocaleString() + '</td></tr>';
            }
        });
        
        // Create preview content
        const previewContent = '<div class="export-paper"><h1>Build Bench - Build Summary</h1><p class="export-date">Date: ' + formatTimestamp(buildEntry.timestamp) + '</p><table class="export-table"><thead><tr><th>Qty</th><th>Category</th><th>Name</th><th>Price</th></tr></thead><tbody>' + tableRows + '<tr class="export-total"><td colspan="3">Total Price:</td><td class="price-col">PHP ' + totalPrice.toLocaleString() + '</td></tr></tbody></table><p class="export-footer">Generated by Build Bench</p></div>';
        
        // Show in modal
        document.getElementById('export-preview').innerHTML = previewContent;
        document.getElementById('export-modal').classList.add('open');
        
    } catch (e) {
        console.error('Export error:', e);
        showNotification('Export failed: ' + e.message, 'error');
    }
}

// Close export modal
function closeExportModal() {
    document.getElementById('export-modal').classList.remove('open');
    currentExportBuildId = null;
}

// Download PDF from preview
function downloadExportPDF() {
    if (!currentExportBuildId) return;
    
    // Close export modal and open name modal
    closeExportModal();
    openNameModal();
}

// Open name modal
function openNameModal() {
    const modal = document.getElementById('name-modal');
    const input = document.getElementById('pdf-name-input');
    if (modal) {
        modal.classList.add('open');
        if (input) {
            input.value = '';
            setTimeout(() => input.focus(), 100);
        }
    }
}

// Close name modal
function closeNameModal() {
    const modal = document.getElementById('name-modal');
    if (modal) {
        modal.classList.remove('open');
    }
}

// Confirm name and download PDF
function confirmNameAndDownload() {
    const input = document.getElementById('pdf-name-input');
    const userName = input ? input.value.trim() : '';
    
    // Close name modal
    closeNameModal();
    
    // Proceed with download
    downloadPDFWithName(userName);
}

// Actually download the PDF with the given name
function downloadPDFWithName(userName) {
    try {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        const history = loadBuildHistory();
        const buildEntry = history.find(b => b.id === currentExportBuildId);
        
        if (!buildEntry) {
            showNotification('Build not found.', 'error');
            return;
        }
        
        const build = buildEntry.build;
        const tableData = [];
        let totalPrice = 0;
        
        CATEGORIES.forEach(cat => {
            const part = build[cat.key];
            if (part && part.name) {
                const price = part.price || 0;
                const priceInPhp = price * USD_TO_PHP;
                totalPrice += priceInPhp;
                const catLabel = cat.label || cat.key;
                tableData.push(['1', catLabel, part.name, 'PHP ' + priceInPhp.toLocaleString()]);
            }
        });
        
        doc.setFontSize(18);
        doc.setFont('helvetica', 'bold');
        doc.text('Build Bench - Build Summary', 14, 20);
        
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text('Date: ' + formatTimestamp(buildEntry.timestamp), 14, 28);
        
        // Table starts at fixed position
        const tableStartY = 35;
        
        doc.autoTable({
            startY: tableStartY,
            head: [['Qty', 'Category', 'Name', 'Price']],
            body: tableData,
            foot: [['', '', 'Total Price', 'PHP ' + totalPrice.toLocaleString()]],
            theme: 'grid',
            headStyles: { fillColor: [66, 66, 66], textColor: 255, fontStyle: 'bold' },
            footStyles: { fillColor: [240, 240, 240], textColor: 0, fontStyle: 'bold' },
            columnStyles: {
                0: { cellWidth: 15, halign: 'center' },
                1: { cellWidth: 35 },
                2: { cellWidth: 85 },
                3: { cellWidth: 45, halign: 'right' }
            },
            margin: { left: 14, right: 14 }
        });
        
        const finalY = doc.lastAutoTable.finalY + 10;
        doc.setFontSize(8);
        doc.setTextColor(128);
        doc.text('Generated by Build Bench', 14, finalY);
        
        // Use user-entered name as filename, or default to build id
        const filename = (userName && userName.trim()) ? userName.trim() + '.pdf' : 'build-' + buildEntry.id + '.pdf';
        doc.save(filename);
        closeExportModal();
        showNotification('PDF downloaded!', 'success');
        
    } catch (e) {
        console.error('Download error:', e);
        showNotification('Download failed: ' + e.message, 'error');
    }
}

// Close export modal
function closeExportModal() {
    document.getElementById('export-modal').classList.remove('open');
}

// Print export
function printExport() {
    const previewContent = document.getElementById('export-preview').innerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.write('<!DOCTYPE html><html><head><title>Build Bench - Print</title><style>body{font-family:Arial,sans-serif;padding:20px}table{width:100%;border-collapse:collapse;margin-top:20px}th,td{border:1px solid #ddd;padding:8px;text-align:left}th{background:#333;color:#fff}.export-total{font-weight:700;background:#f0f0f0}</style></head><body>' + previewContent + '</body></html>');
    printWindow.document.close();
    printWindow.focus();
    setTimeout(function() {
        printWindow.print();
    }, 300);
}

// Load a specific build from history back to workspace
function loadBuildFromHistory(buildId) {
    const history = loadBuildHistory();
    const buildEntry = history.find(b => b.id === buildId);
    
    if (!buildEntry) {
        showNotification('Build not found in history.', 'warning');
        return false;
    }
    
    // Validate and resolve the build
    const resolved = resolveBuild(buildEntry.build);
    
    if (isBuildEmpty(resolved)) {
        showNotification('Build data is corrupted or empty.', 'error');
        return false;
    }
    
    currentBuild = resolved;
    saveBuildToStorage();
    renderPartsList();
    renderBuildSummary();
    renderCompatibilityBanner();
    
    // Hide performance panel when loading - user needs to click stress test button
    if (performancePanelEl) {
        performancePanelEl.style.display = 'none';
    }
    
    showNotification('Build loaded from history!', 'success');
    closeHistoryModal();
    return true;
}

// Format timestamp for display
function formatTimestamp(isoString) {
    try {
        const date = new Date(isoString);
        return date.toLocaleString('en-PH', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    } catch (e) {
        return 'Unknown date';
    }
}

// Render the build history list
function renderBuildHistoryList() {
    const historyListEl = document.getElementById('history-list');
    if (!historyListEl) return;
    
    const history = loadBuildHistory();
    
    if (history.length === 0) {
        historyListEl.innerHTML = '<div class="history-empty">No saved builds yet. Save your first build to see it here!</div>';
        return;
    }
    
    historyListEl.innerHTML = history.map(entry => {
        const summary = entry.summary;
        const partsList = summary.parts.length > 0 
            ? summary.parts.join(', ') 
            : 'No parts';
        
        return `
            <div class="history-item" data-build-id="${entry.id}">
                <div class="history-item-header">
                    <span class="history-date">${formatTimestamp(entry.timestamp)}</span>
                    <span class="history-price">${formatPrice(summary.totalPrice)}</span>
                </div>
                <div class="history-parts">${partsList}</div>
                <div class="history-parts-count">${summary.partsCount} component(s)</div>
                <div class="history-actions">
                    <button class="history-load-btn" onclick="loadBuildFromHistory('${entry.id}')" title="Load this build">
                        Load
                    </button>
                    <button class="history-export-btn" onclick="exportBuildToPDF('${entry.id}')" title="Export to PDF">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="export-icon">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="7 10 12 15 17 10"></polyline>
                            <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                        Export
                    </button>
                    <button class="history-delete-btn" onclick="deleteBuildFromHistory('${entry.id}')" title="Delete this build">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="trash-icon">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            <line x1="10" y1="11" x2="10" y2="17"></line>
                            <line x1="14" y1="11" x2="14" y2="17"></line>
                        </svg>
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Open build history modal
function openHistoryModal() {
    const modal = document.getElementById('history-modal');
    if (!modal) return;
    
    renderBuildHistoryList();
    modal.classList.add('open');
}

// Close build history modal
function closeHistoryModal() {
    const modal = document.getElementById('history-modal');
    if (!modal) return;
    modal.classList.remove('open');
}

// ========================================
// NOTIFICATION SYSTEM
// ========================================

function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span class="notification-icon">${getNotificationIcon(type)}</span>
        <span class="notification-message">${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Trigger animation
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Auto remove after delay
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

function getNotificationIcon(type) {
    const icons = {
        success: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
        error: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
        warning: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        info: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>'
    };
    return icons[type] || icons.info;
}

// ========================================
// END BUILD HISTORY FUNCTIONALITY
// ========================================

function loadBuildFromStorage() {
    try {
        const raw = localStorage.getItem(BUILD_STORAGE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' ? parsed : null;
    } catch (e) {
        return null;
    }
}

function resolveBuild(rawBuild) {
    const resolved = { ...DEFAULT_BUILD };
    if (!rawBuild || typeof rawBuild !== 'object') return resolved;

    CATEGORIES.forEach(cat => {
        const raw = rawBuild[cat.key];
        if (!raw) return;
        const options = PARTS_DB[cat.key] || [];
        const match = options.find(o => o && (o.id === raw.id));
        if (match) resolved[cat.key] = match;
    });

    return resolved;
}

function parseBuildFromUrl() {
    try {
        const params = new URLSearchParams(window.location.search);
        const ids = {};
        CATEGORIES.forEach(cat => {
            const v = params.get(cat.key);
            if (v) ids[cat.key] = { id: v };
        });
        return Object.keys(ids).length ? ids : null;
    } catch (e) {
        return null;
    }
}

function setPrintTimestamp() {
    if (!printTimestampEl) return;
    try {
        printTimestampEl.textContent = new Date().toLocaleString('en-PH');
    } catch (e) {
        printTimestampEl.textContent = '';
    }
}

// Toggle Performance Details
function togglePerformanceDetails() {
    const panel = document.getElementById('performance-panel');
    const content = panel.querySelector('.performance-content');
    
    if (content.classList.contains('details-open')) {
        content.classList.remove('details-open');
        content.querySelector('.click-hint').textContent = '(Click for details)';
    } else {
        content.classList.add('details-open');
        content.querySelector('.click-hint').textContent = '(Click to close)';
    }
}

function printBuild() {
    setPrintTimestamp();
    window.print();
}

let currentBuild = resolveBuild(loadBuildFromStorage());

let activeCategory = null;
let currentModalCategory = null;
let currentModalOptions = [];

// DOM Elements
const partsListEl = document.getElementById('parts-list');
const buildGridEl = document.getElementById('build-grid');
const totalPriceEl = document.getElementById('total-price');
const modalOverlay = document.getElementById('modal-overlay');
const modalTitle = document.getElementById('modal-title');
const modalOptions = document.getElementById('modal-options');
const modalClose = document.getElementById('modal-close');
const modalSearchEl = document.getElementById('modal-search');
const modalBrandFilterEl = document.getElementById('modalBrandFilter');
const modalSortEl = document.getElementById('modalSort');
const budgetInputEl = document.getElementById('budgetInput');
const autoBuildBtn = document.getElementById('autoBuildBtn');
const resetBuildBtn = document.getElementById('resetBuildBtn');
const printBuildBtn = document.getElementById('printBuildBtn');
const printTimestampEl = document.getElementById('printTimestamp');
const performanceSummaryEl = document.getElementById('performance-summary');
const performancePanelEl = document.getElementById('performance-panel');
const runStressTestBtn = document.getElementById('runStressTestBtn');

function getBrandClass(brand) {
    const brandMap = {
        'Intel': 'brand-intel', 'AMD': 'brand-amd', 'NVIDIA': 'brand-nvidia',
        'Samsung': 'brand-samsung', 'Western Digital': 'brand-western-digital',
        'Corsair': 'brand-corsair', 'G.Skill': 'brand-gskill', 'Kingston': 'brand-kingston',
        'ASUS': 'brand-asus', 'MSI': 'brand-msi', 'Gigabyte': 'brand-gigabyte',
        'EVGA': 'brand-evga', 'Seasonic': 'brand-seasonic', 'be quiet!': 'brand-be-quiet', 'Crucial': 'brand-crucial'
    };
    return brandMap[brand] || 'brand-intel';
}

function highlightComponent(category) {
    document.querySelectorAll('.component-zone').forEach(zone => zone.classList.remove('active'));
    
    // Toggle glow effect with category-specific color
    const glow = document.querySelector('.pc-case-glow');
    if (glow) {
        if (category) {
            glow.classList.add('active');
            // Set glow color based on category
            let glowColor;
            if (category === 'cpu') {
                glowColor = 'rgba(239, 68, 68, 0.5)'; // Red
            } else if (category === 'gpu') {
                glowColor = 'rgba(34, 197, 94, 0.5)'; // Green
            } else if (category === 'ram') {
                glowColor = 'rgba(59, 130, 246, 0.5)'; // Blue
            } else if (category === 'storage') {
                glowColor = 'rgba(6, 182, 212, 0.5)'; // Cyan
            } else if (category === 'psu') {
                glowColor = 'rgba(168, 85, 247, 0.5)'; // Violet
            } else if (category === 'motherboard') {
                glowColor = 'rgba(255, 255, 255, 0.5)'; // White
            }
            glow.style.background = `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`;
        } else {
            glow.classList.remove('active');
            glow.style.background = '';
        }
    }
    
    if (category) {
        const zone = document.getElementById(`zone-${category}`);
        if (zone) {
            zone.classList.add('active');
        }
    } else {
        // Reset to default colors for GPU/CPU when nothing is highlighted
        updateGPUColors(currentBuild.gpu.brand);
        updateCPUColors(currentBuild.cpu.brand);
    }
}

function updateGPUColors(brand) {
    const gpuZone = document.getElementById('zone-gpu');
    if (gpuZone) {
        const color = brand === 'NVIDIA' ? '#5dab7a' : '#c26b6b';
        gpuZone.querySelectorAll('circle[stroke]').forEach(circle => circle.setAttribute('stroke', color));
        const text = gpuZone.querySelector('text');
        if (text) text.setAttribute('fill', color);
    }
}

function updateCPUColors(brand) {
    const cpuZone = document.getElementById('zone-cpu');
    if (cpuZone) {
        cpuZone.setAttribute('fill', brand === 'Intel' ? '#252530' : '#2a2528');
        cpuZone.setAttribute('stroke', brand === 'Intel' ? '#9d8dd0' : '#c26b6b');
    }
}

function renderPartsList() {
    partsListEl.innerHTML = '';
    CATEGORIES.forEach((cat, index) => {
        const part = currentBuild[cat.key];
        const card = document.createElement('div');
        card.className = 'part-card' + (part ? '' : ' empty');
        card.style.animationDelay = `${index * 0.1}s`;
        card.dataset.category = cat.key;
        
        // If no part selected, show "Click to select"
        if (!part) {
            card.innerHTML = `
                <div class="part-info">
                    <div class="part-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${cat.icon}</svg>
                    </div>
                    <div class="part-details">
                        <span class="part-label">${cat.label}</span>
                        <span class="part-name placeholder">Click to select</span>
                        <span class="part-specs">Select a ${cat.label.toLowerCase()}</span>
                    </div>
                </div>
                <div class="part-right">
                    <span class="part-price">-</span>
                    <span class="part-edit-hint">Select</span>
                </div>
            `;
        } else {
            card.innerHTML = `
                <div class="part-info">
                    <div class="part-icon">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${cat.icon}</svg>
                    </div>
                    <div class="part-details">
                        <span class="part-label">${cat.label}</span>
                        <span class="part-name">${part.name}</span>
                        <span class="part-specs">${part.specs}</span>
                    </div>
                </div>
                <div class="part-right">
                    <span class="part-price">${formatPrice(part.price)}</span>
                    <span class="part-edit-hint">Click to change</span>
                </div>
            `;
        }
        card.addEventListener('mouseenter', () => { activeCategory = cat.key; highlightComponent(cat.key); });
        card.addEventListener('mouseleave', () => { activeCategory = null; highlightComponent(null); });
        card.addEventListener('click', () => { openModal(cat.key); });
        partsListEl.appendChild(card);
    });
}

function renderBuildSummary() {
    buildGridEl.innerHTML = '';
    let total = 0;
    CATEGORIES.forEach(cat => {
        const part = currentBuild[cat.key];
        if (part) {
            total += part.price;
        }
        const item = document.createElement('div');
        item.className = 'build-item' + (part ? '' : ' empty');
        
        if (!part) {
            item.innerHTML = `
                <div class="build-item-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${cat.icon}</svg>
                </div>
                <div class="build-item-info">
                    <div class="build-item-label">${cat.label}</div>
                    <div class="build-item-name placeholder">Not selected</div>
                </div>
                <div class="build-item-price">-</div>
            `;
        } else {
            item.innerHTML = `
                <div class="build-item-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${cat.icon}</svg>
                </div>
                <div class="build-item-info">
                    <div class="build-item-label">${cat.label}</div>
                    <div class="build-item-name">${part.name}</div>
                </div>
                <div class="build-item-price">${formatPrice(part.price)}</div>
            `;
        }
        buildGridEl.appendChild(item);
    });
    totalPriceEl.textContent = total > 0 ? formatPrice(total) : '₱0';
}

function getCompatibilityIssues(build) {
    const issues = [];
    const cpu = build.cpu;
    const mb = build.motherboard;
    const ram = build.ram;

    if (cpu && mb && cpu.socket && mb.socket && cpu.socket !== mb.socket) {
        issues.push({ id: 'cpu-mb-socket', severity: 'error', message: `CPU socket (${cpu.socket}) doesn't match motherboard (${mb.socket}).` });
    }
    if (ram && mb && ram.ramType && mb.ramType && ram.ramType !== mb.ramType) {
        issues.push({ id: 'ram-mb-type', severity: 'error', message: `RAM type (${ram.ramType}) doesn't match motherboard (${mb.ramType}).` });
    }

    return issues;
}

function renderCompatibilityBanner() {
    const issues = getCompatibilityIssues(currentBuild);
    const existing = document.getElementById('compatibilityBanner');
    if (!issues.length) {
        if (existing) existing.remove();
        return;
    }

    const banner = existing || document.createElement('div');
    banner.id = 'compatibilityBanner';
    banner.className = 'compat-banner';
    banner.innerHTML = `
        <div class="compat-banner-title">Compatibility issues</div>
        <ul class="compat-banner-list">
            ${issues.map(i => `<li>${i.message}</li>`).join('')}
        </ul>
    `;

    const host = document.querySelector('.summary-panel');
    if (host && !existing) host.prepend(banner);
}

function openModal(category) {
    currentModalCategory = category;
    const cat = CATEGORIES.find(c => c.key === category);
    modalTitle.textContent = `Select ${cat.label}`;
    const options = PARTS_DB[category] || [];
    modalOptions.innerHTML = '';
    if (modalSearchEl) modalSearchEl.value = '';
    if (modalBrandFilterEl) modalBrandFilterEl.value = '';
    if (modalSortEl) modalSortEl.value = 'recommended';

    currentModalOptions = [...options];
    renderModalToolbarOptions(category, currentModalOptions);
    renderModalOptions(category, sortModalOptions(currentModalOptions));
    modalOverlay.classList.add('open');
}

function renderModalToolbarOptions(category, options) {
    if (!modalBrandFilterEl) return;
    const brands = Array.from(new Set((options || []).map(o => o.brand).filter(Boolean))).sort((a, b) => a.localeCompare(b));
    modalBrandFilterEl.innerHTML = `<option value="">All brands</option>${brands.map(b => `<option value="${b}">${b}</option>`).join('')}`;
}

function renderModalOptions(category, options) {
    modalOptions.innerHTML = '';
    const currentPart = currentBuild[category];
    (options || []).forEach((option, index) => {
        const isSelected = currentPart && currentPart.id === option.id;
        // When no part is selected yet, show all as compatible for selection
        const candidateBuild = { ...currentBuild, [category]: option };
        const isCompatible = getCompatibilityIssues(candidateBuild).length === 0;
        const compatibilityIssues = getCompatibilityIssues(candidateBuild);
        const incompatibilityReason = compatibilityIssues.length > 0 ? compatibilityIssues[0].message : '';
        const card = document.createElement('div');
        card.className = `option-card ${isSelected ? 'selected' : ''} ${isCompatible ? '' : 'incompatible'}`;
        card.style.animationDelay = `${index * 0.05}s`;
        card.dataset.search = `${option.name} ${option.brand} ${option.specs}`.toLowerCase();
        card.dataset.brand = (option.brand || '').toLowerCase();
        card.dataset.price = String(option.price ?? 0);
        card.dataset.score = String(option.score ?? 0);
        card.dataset.incompatibilityReason = incompatibilityReason;
        card.dataset.incompatible = isCompatible ? 'false' : 'true';
        card.dataset.reason = incompatibilityReason;
        card.innerHTML = `
            <div class="option-info">
                <h4>${option.name}</h4>
                <div class="option-meta"><span class="brand-badge ${getBrandClass(option.brand)}">${option.brand}</span></div>
                <div class="option-specs">${option.specs}</div>
            </div>
            <div class="option-actions">
                <button class="details-btn" onclick="event.stopPropagation(); showDetails('${option.id}', '${category}')">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="10"/>
                        <path d="M12 16v-4"/>
                        <path d="M12 8h.01"/>
                    </svg>
                    Details
                </button>
                <div class="option-right">
                    <span class="option-price">${formatPrice(option.price)}</span>
                    <span class="option-status ${isSelected ? 'current' : (isCompatible ? 'select' : 'incompat')}">${isSelected ? '✓ Current' : (isCompatible ? 'Select' : 'Incompatible')}</span>
                </div>
            </div>
        `;
        if (!isSelected && isCompatible) {
            card.addEventListener('click', () => { selectOption(category, option); });
        }
        modalOptions.appendChild(card);
    });

    applyModalFilters();
    
    // Initialize tooltip listeners after rendering
    initIncompatibilityTooltips();
}

function showDetails(optionId, category) {
    const option = PARTS_DB[category]?.find(o => o.id === optionId);
    if (!option) return;
    
    const detailsModal = document.getElementById('details-modal');
    const detailsTitle = document.getElementById('details-title');
    const detailsContent = document.getElementById('details-content');
    
    const releaseDate = option.releaseDate ? new Date(option.releaseDate).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A';
    const age = option.releaseDate ? getAge(option.releaseDate) : 'N/A';
    
    let specsHTML = '<div class="details-specs-grid">';
    const cat = CATEGORIES.find(c => c.key === category);
    
    // Category-specific specs
    if (category === 'cpu') {
        specsHTML += `<div class="spec-item"><span class="spec-label">Cores</span><span class="spec-value">${option.cores || 'N/A'}</span></div>`;
        specsHTML += `<div class="spec-item"><span class="spec-label">Threads</span><span class="spec-value">${option.threads || 'N/A'}</span></div>`;
        specsHTML += `<div class="spec-item"><span class="spec-label">Socket</span><span class="spec-value">${option.socket || 'N/A'}</span></div>`;
        specsHTML += `<div class="spec-item"><span class="spec-label">Score</span><span class="spec-value">${option.score || 'N/A'}</span></div>`;
    } else if (category === 'gpu') {
        specsHTML += `<div class="spec-item"><span class="spec-label">VRAM</span><span class="spec-value">${option.vram || 'N/A'} GB</span></div>`;
        specsHTML += `<div class="spec-item"><span class="spec-label">Score</span><span class="spec-value">${option.score || 'N/A'}</span></div>`;
    } else if (category === 'ram') {
        specsHTML += `<div class="spec-item"><span class="spec-label">Capacity</span><span class="spec-value">${option.capacity || 'N/A'} GB</span></div>`;
        specsHTML += `<div class="spec-item"><span class="spec-label">Speed</span><span class="spec-value">${option.speed || 'N/A'} MHz</span></div>`;
        specsHTML += `<div class="spec-item"><span class="spec-label">Type</span><span class="spec-value">${option.ramType || 'N/A'}</span></div>`;
        specsHTML += `<div class="spec-item"><span class="spec-label">Score</span><span class="spec-value">${option.score || 'N/A'}</span></div>`;
    } else if (category === 'storage') {
        specsHTML += `<div class="spec-item"><span class="spec-label">Interface</span><span class="spec-value">${option.specs || 'N/A'}</span></div>`;
    } else if (category === 'motherboard') {
        specsHTML += `<div class="spec-item"><span class="spec-label">Socket</span><span class="spec-value">${option.socket || 'N/A'}</span></div>`;
        specsHTML += `<div class="spec-item"><span class="spec-label">RAM Type</span><span class="spec-value">${option.ramType || 'N/A'}</span></div>`;
    } else if (category === 'psu') {
        specsHTML += `<div class="spec-item"><span class="spec-label">Wattage</span><span class="spec-value">${option.wattage || 'N/A'}W</span></div>`;
    }
    specsHTML += '</div>';
    
    detailsTitle.innerHTML = `<span class="brand-badge ${getBrandClass(option.brand)}">${option.brand}</span> ${option.name}`;
    detailsContent.innerHTML = `
        <div class="details-header">
            <div class="details-price">${formatPrice(option.price)}</div>
            <div class="details-specs">${option.specs}</div>
        </div>
        <div class="details-section">
            <h4>Release Information</h4>
            <div class="details-info-grid">
                <div class="info-item">
                    <span class="info-label">Release Date</span>
                    <span class="info-value">${releaseDate}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Age</span>
                    <span class="info-value">${age}</span>
                </div>
            </div>
        </div>
        <div class="details-section">
            <h4>Specifications</h4>
            ${specsHTML}
        </div>
        <div class="details-section">
            <h4>History</h4>
            <p class="details-history">${option.history || 'No history information available.'}</p>
        </div>
    `;
    
    detailsModal.classList.add('open');
}

function getAge(releaseDate) {
    const release = new Date(releaseDate);
    const now = new Date();
    const diffTime = Math.abs(now - release);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const diffMonths = Math.floor(diffDays / 30);
    const diffYears = Math.floor(diffDays / 365);
    
    if (diffYears > 0) {
        return `${diffYears} year${diffYears > 1 ? 's' : ''} old`;
    } else if (diffMonths > 0) {
        return `${diffMonths} month${diffMonths > 1 ? 's' : ''} old`;
    } else {
        return `${diffDays} day${diffDays > 1 ? 's' : ''} old`;
    }
}

function closeDetailsModal() {
    const detailsModal = document.getElementById('details-modal');
    detailsModal.classList.remove('open');
}

function runStressTest() {
    if (!runStressTestBtn || !performancePanelEl) return;
    
    // Check if all parts are selected
    const allPartsSelected = CATEGORIES.every(cat => currentBuild[cat.key]);
    if (!allPartsSelected) {
        showNotification('Please select all parts before running the stress test!', 'warning');
        return;
    }
    
    // Show loading state
    runStressTestBtn.disabled = true;
    runStressTestBtn.classList.add('loading');
    runStressTestBtn.innerHTML = `
        <svg class="spinner" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
        </svg>
        Running Stress Test...
    `;
    
    // Collect all components to analyze
    const components = [
        { name: currentBuild.cpu.name, type: 'CPU', icon: 'cpu' },
        { name: currentBuild.gpu.name, type: 'GPU', icon: 'gpu' },
        { name: currentBuild.ram.name, type: 'RAM', icon: 'ram' },
        { name: currentBuild.storage?.name || 'Storage', type: 'Storage', icon: 'storage' },
        { name: currentBuild.motherboard?.name || 'Motherboard', type: 'Motherboard', icon: 'mobo' },
        { name: currentBuild.psu?.name || 'PSU', type: 'PSU', icon: 'psu' }
    ];
    
    let currentIndex = 0;
    const totalTime = 3000;
    const timePerComponent = totalTime / components.length;
    
    // Show loading animation in performance panel
    performancePanelEl.style.display = 'block';
    performanceSummaryEl.innerHTML = `
        <div class="minimal-loading">
            <div class="minimal-loader">
                <div class="loader-bar"></div>
                <div class="loader-bar"></div>
                <div class="loader-bar"></div>
            </div>
            <div class="minimal-text">
                <span class="loading-component">Analyzing ${components[0].type}: ${components[0].name.split(' ').slice(0, 2).join(' ')}</span>
            </div>
        </div>
    `;
    
    // Cycle through components
    const loadingInterval = setInterval(() => {
        currentIndex++;
        if (currentIndex >= components.length) {
            clearInterval(loadingInterval);
            return;
        }
        
        const comp = components[currentIndex];
        const loadingEl = document.querySelector('.loading-component');
        if (loadingEl) {
            loadingEl.textContent = `Analyzing ${comp.type}: ${comp.name.split(' ').slice(0, 2).join(' ')}`;
        }
    }, timePerComponent);
    
    // After 3 seconds, show the results
    setTimeout(() => {
        clearInterval(loadingInterval);
        runStressTestBtn.disabled = false;
        runStressTestBtn.classList.remove('loading');
        runStressTestBtn.innerHTML = `
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
            Run Stress Test
        `;
        
        // Render the actual performance results
        renderPerformanceSummaryInline();
    }, totalTime);
}

function applyModalFilters() {
    const q = (modalSearchEl?.value || '').trim().toLowerCase();
    const brand = (modalBrandFilterEl?.value || '').trim().toLowerCase();
    const cards = modalOptions ? Array.from(modalOptions.querySelectorAll('.option-card')) : [];
    cards.forEach(card => {
        const hay = (card.dataset.search || '');
        const b = (card.dataset.brand || '');
        const matchQ = !q || hay.includes(q);
        const matchBrand = !brand || b === brand;
        card.style.display = (matchQ && matchBrand) ? '' : 'none';
    });
}

function sortModalOptions(options) {
    const sort = modalSortEl?.value || 'recommended';
    const isCompatible = (opt) => getCompatibilityIssues({ ...currentBuild, [currentModalCategory]: opt }).length === 0;

    const byName = (a, b) => (a.name || '').localeCompare(b.name || '');
    const byPriceAsc = (a, b) => (a.price ?? 0) - (b.price ?? 0);
    const byPriceDesc = (a, b) => (b.price ?? 0) - (a.price ?? 0);
    const byScoreDesc = (a, b) => (b.score ?? 0) - (a.score ?? 0);

    const recommended = (a, b) => {
        // Compatible first, then current first, then score/price/name
        const ac = isCompatible(a) ? 0 : 1;
        const bc = isCompatible(b) ? 0 : 1;
        if (ac !== bc) return ac - bc;
        const aSel = currentBuild[currentModalCategory]?.id === a.id ? 0 : 1;
        const bSel = currentBuild[currentModalCategory]?.id === b.id ? 0 : 1;
        if (aSel !== bSel) return aSel - bSel;
        const s = byScoreDesc(a, b);
        if (s !== 0) return s;
        const p = byPriceAsc(a, b);
        if (p !== 0) return p;
        return byName(a, b);
    };

    const sorted = [...(options || [])];
    if (sort === 'price-asc') sorted.sort(byPriceAsc);
    else if (sort === 'price-desc') sorted.sort(byPriceDesc);
    else if (sort === 'score-desc') sorted.sort(byScoreDesc);
    else if (sort === 'name-asc') sorted.sort(byName);
    else sorted.sort(recommended);
    return sorted;
}

function closeModal() {
    modalOverlay.classList.remove('open');
    currentModalCategory = null;
    if (modalSearchEl) modalSearchEl.value = '';
    if (modalBrandFilterEl) modalBrandFilterEl.value = '';
}

function selectOption(category, option) {
    currentBuild[category] = option;
    if (category === 'gpu' && option) updateGPUColors(option.brand);
    else if (category === 'cpu' && option) updateCPUColors(option.brand);
    renderPartsList();
    renderBuildSummary();
    renderCompatibilityBanner();
    saveBuildToStorage();
    // Hide performance panel when parts change
    if (performancePanelEl) {
        performancePanelEl.style.display = 'none';
    }
    closeModal();
}

function resetBuild() {
    showNotification('Build reset successfully!', 'success');
    currentBuild = {
        cpu: null,
        gpu: null,
        ram: null,
        storage: null,
        motherboard: null,
        psu: null
    };
    saveBuildToStorage();
    renderPartsList();
    renderBuildSummary();
    renderCompatibilityBanner();
    // Hide performance panel on reset
    if (performancePanelEl) {
        performancePanelEl.style.display = 'none';
    }
    highlightComponent(null);
}

function buildWithinBudgetPHP(budgetPhp) {
    if (!budgetPhp || budgetPhp <= 0) return;
    const budgetUsd = budgetPhp / USD_TO_PHP;
    const result = {};

    // Balanced budget distribution percentages
    // CPU: 20%, GPU: 35%, RAM: 10%, Storage: 8%, Motherboard: 15%, PSU: 12%
    const budgetRatio = {
        cpu: 0.20,
        gpu: 0.35,
        ram: 0.10,
        storage: 0.08,
        motherboard: 0.15,
        psu: 0.12
    };

    // Calculate target prices in USD for each component
    const targetPrices = {
        cpu: budgetUsd * budgetRatio.cpu,
        gpu: budgetUsd * budgetRatio.gpu,
        ram: budgetUsd * budgetRatio.ram,
        storage: budgetUsd * budgetRatio.storage,
        motherboard: budgetUsd * budgetRatio.motherboard,
        psu: budgetUsd * budgetRatio.psu
    };

    // Find the best balanced parts based on target prices
    let bestBuild = null;
    let bestScore = -Infinity;

    // Loop through all CPUs
    PARTS_DB.cpu.forEach(cpu => {
        const cpuPrice = cpu.price ?? 0;
        if (cpuPrice > targetPrices.cpu * 1.3 || cpuPrice < targetPrices.cpu * 0.3) return;
        
        // Loop through all motherboards
        PARTS_DB.motherboard.forEach(mb => {
            const mbPrice = mb.price ?? 0;
            if (!cpu.socket || !mb.socket || cpu.socket !== mb.socket) return;
            if (mbPrice > targetPrices.motherboard * 1.3 || mbPrice < targetPrices.motherboard * 0.3) return;
            
            // Loop through all RAM
            PARTS_DB.ram.forEach(ram => {
                const ramPrice = ram.price ?? 0;
                if (!ram.ramType || !mb.ramType || ram.ramType !== mb.ramType) return;
                if (ramPrice > targetPrices.ram * 1.3 || ramPrice < targetPrices.ram * 0.3) return;
                
                // Loop through all GPUs
                PARTS_DB.gpu.forEach(gpu => {
                    const gpuPrice = gpu.price ?? 0;
                    if (gpuPrice > targetPrices.gpu * 1.3 || gpuPrice < targetPrices.gpu * 0.3) return;
                    
                    // Check bottleneck: GPU score should not be more than 2x CPU score
                    const cpuScore = cpu.score || 50;
                    const gpuScore = gpu.score || 50;
                    if (gpuScore > cpuScore * 2.5) return; // Skip if GPU is too powerful for CPU
                    if (cpuScore > gpuScore * 2) return; // Skip if CPU is too powerful for GPU
                    
                    // Loop through all storage
                    PARTS_DB.storage.forEach(storage => {
                        const storagePrice = storage.price ?? 0;
                        if (storagePrice > targetPrices.storage * 1.5) return;
                        
                        // Loop through all PSUs
                        PARTS_DB.psu.forEach(psu => {
                            const psuPrice = psu.price ?? 0;
                            if (psuPrice > targetPrices.psu * 1.5) return;
                            
                            const totalPrice = cpuPrice + mbPrice + ramPrice + gpuPrice + storagePrice + psuPrice;
                            
                            // Calculate how close to target budget
                            const budgetDiff = Math.abs(budgetUsd - totalPrice);
                            
                            // Score: prefer builds closer to budget with balanced parts
                            const balanceScore = (cpuScore + gpuScore) / 2;
                            const score = balanceScore - (budgetDiff * 0.1);
                            
                            if (score > bestScore) {
                                bestScore = score;
                                bestBuild = {
                                    cpu, motherboard: mb, ram, gpu, storage, psu,
                                    price: totalPrice
                                };
                            }
                        });
                    });
                });
            });
        });
    });

    // If no balanced build found, try a more relaxed approach
    if (!bestBuild) {
        let bestDiff = Infinity;
        PARTS_DB.cpu.forEach(cpu => {
            PARTS_DB.motherboard.forEach(mb => {
                if (!cpu.socket || !mb.socket || cpu.socket !== mb.socket) return;
                PARTS_DB.ram.forEach(ram => {
                    if (!ram.ramType || !mb.ramType || ram.ramType !== mb.ramType) return;
                    const cpuMbRamPrice = (cpu.price ?? 0) + (mb.price ?? 0) + (ram.price ?? 0);
                    PARTS_DB.gpu.forEach(gpu => {
                        const withGpu = cpuMbRamPrice + (gpu.price ?? 0);
                        // Check basic bottleneck
                        const cpuScore = cpu.score || 50;
                        const gpuScore = gpu.score || 50;
                        if (gpuScore > cpuScore * 3) return;
                        PARTS_DB.storage.forEach(storage => {
                            const withStorage = withGpu + (storage.price ?? 0);
                            PARTS_DB.psu.forEach(psu => {
                                const totalPrice = withStorage + (psu.price ?? 0);
                                const diff = Math.abs(budgetUsd - totalPrice);
                                if (diff < bestDiff) {
                                    bestDiff = diff;
                                    bestBuild = {
                                        cpu, motherboard: mb, ram, gpu, storage, psu,
                                        price: totalPrice
                                    };
                                }
                            });
                        });
                    });
                });
            });
        });
    }

    if (!bestBuild) return;

    // Apply the best build
    result.cpu = bestBuild.cpu;
    result.motherboard = bestBuild.motherboard;
    result.ram = bestBuild.ram;
    result.gpu = bestBuild.gpu;
    result.storage = bestBuild.storage;
    result.psu = bestBuild.psu;

    currentBuild = resolveBuild(result);
    updateGPUColors(currentBuild.gpu.brand);
    updateCPUColors(currentBuild.cpu.brand);
    renderPartsList();
    renderBuildSummary();
    renderCompatibilityBanner();
    if (performancePanelEl) {
        performancePanelEl.style.display = 'none';
    }
    saveBuildToStorage();
}

// Benchmark / performance functions (used for inline preview)
const GAMES = [
    { id: 'valorant', name: 'Valorant', type: 'cpu', baseFPS: { low: 450, med: 380, high: 320, ultra: 280 } },
    { id: 'cs2', name: 'CS2', type: 'cpu', baseFPS: { low: 400, med: 340, high: 280, ultra: 240 } },
    { id: 'apex', name: 'Apex Legends', type: 'balanced', baseFPS: { low: 220, med: 180, high: 150, ultra: 120 } },
    { id: 'fortnite', name: 'Fortnite', type: 'balanced', baseFPS: { low: 200, med: 160, high: 130, ultra: 100 } },
    { id: 'warzone', name: 'Warzone', type: 'gpu', baseFPS: { low: 140, med: 110, high: 85, ultra: 65 } },
    { id: 'gta5', name: 'GTA V', type: 'balanced', baseFPS: { low: 180, med: 150, high: 120, ultra: 95 } },
    { id: 'cyberpunk', name: 'Cyberpunk 2077', type: 'gpu', baseFPS: { low: 120, med: 85, high: 60, ultra: 40 } },
    { id: 'eldenring', name: 'Elden Ring', type: 'gpu', baseFPS: { low: 140, med: 110, high: 85, ultra: 65 } },
    { id: 'lol', name: 'League of Legends', type: 'cpu', baseFPS: { low: 500, med: 420, high: 350, ultra: 300 } }
];

function calculateScore() {
    const cpuScore = currentBuild.cpu.score || 50;
    const gpuScore = currentBuild.gpu.score || 50;
    const ramScore = currentBuild.ram.score || 50;
    const overallScore = Math.round((gpuScore * 0.5) + (cpuScore * 0.35) + (ramScore * 0.15));
    return Math.min(100, overallScore);
}

function getPerformanceTier(score) {
    if (score < 30) return { name: 'Budget', class: 'tier-budget', color: '#9ca3af' };
    if (score < 50) return { name: 'Entry Level', class: 'tier-entry', color: '#5dab7a' };
    if (score < 70) return { name: 'Mid-Range', class: 'tier-mid', color: '#6b8ec4' };
    if (score < 90) return { name: 'High-End', class: 'tier-high', color: '#9d7dc4' };
    return { name: 'BEAST', class: 'tier-beast', color: '#c26b6b' };
}

function getBottleneck() {
    const cpuScore = currentBuild.cpu.score || 50;
    const gpuScore = currentBuild.gpu.score || 50;
    const diff = Math.abs(cpuScore - gpuScore);
    if (diff < 15) return { type: 'none', message: 'Perfectly balanced build!' };
    if (gpuScore > cpuScore + 20) return { type: 'cpu', message: 'CPU bottleneck - Consider upgrading processor' };
    return { type: 'gpu', message: 'GPU bottleneck - Consider upgrading graphics card' };
}

function getMonitorRecommendation(score) {
    if (score < 30) return '60Hz 1080p';
    if (score < 50) return '75Hz 1080p';
    if (score < 70) return '144Hz 1080p / 60Hz 1440p';
    if (score < 90) return '144Hz 1440p';
    return '240Hz 1440p / 144Hz 4K';
}

function calculateGameFPS(game, resolution, cpuScore, gpuScore) {
    const resMultipliers = { '1080p': 1, '1440p': 0.7, '4k': 0.45 };
    const multiplier = resMultipliers[resolution] || 1;
    
    let gameMultiplier;
    if (game.type === 'cpu') {
        gameMultiplier = (cpuScore / 50) * 0.6 + (gpuScore / 50) * 0.4;
    } else if (game.type === 'gpu') {
        gameMultiplier = (cpuScore / 50) * 0.3 + (gpuScore / 50) * 0.7;
    } else {
        gameMultiplier = (cpuScore / 50) * 0.45 + (gpuScore / 50) * 0.55;
    }
    
    const settings = {};
    ['low', 'med', 'high', 'ultra'].forEach(setting => {
        settings[setting] = Math.round(game.baseFPS[setting] * multiplier * gameMultiplier);
    });
    return settings;
}

function getGrade(fps) {
    if (fps >= 144) return 'S';
    if (fps >= 100) return 'A';
    if (fps >= 60) return 'B';
    if (fps >= 30) return 'C';
    return 'D';
}

function renderPerformanceSummaryInline() {
    const score = calculateScore();
    const tier = getPerformanceTier(score);
    const bottleneck = getBottleneck();
    const monitorRec = getMonitorRecommendation(score);
    const cpuScore = currentBuild.cpu.score || 50;
    const gpuScore = currentBuild.gpu.score || 50;
    const ramScore = currentBuild.ram.score || 50;
    const storageScore = currentBuild.storage ? Math.min(100, 50 + (currentBuild.storage.specs.includes('990 Pro') || currentBuild.storage.specs.includes('SN850X') ? 50 : currentBuild.storage.specs.includes('980') || currentBuild.storage.specs.includes('SN770') ? 40 : currentBuild.storage.specs.includes('970') ? 30 : 20)) : 50;
    const motherboardScore = currentBuild.motherboard ? Math.min(100, 50 + (currentBuild.motherboard.specs.includes('Z790') || currentBuild.motherboard.specs.includes('X670E') ? 50 : currentBuild.motherboard.specs.includes('Z690') || currentBuild.motherboard.specs.includes('X670') ? 40 : currentBuild.motherboard.specs.includes('Z590') || currentBuild.motherboard.specs.includes('B550') ? 30 : 20)) : 50;
    const psuScore = currentBuild.psu ? Math.min(100, 50 + (currentBuild.psu.wattage >= 1000 ? 50 : currentBuild.psu.wattage >= 850 ? 40 : currentBuild.psu.wattage >= 750 ? 30 : currentBuild.psu.wattage >= 650 ? 20 : 10)) : 50;
    
    const gpuUsage = Math.min(99, Math.round(65 + (gpuScore / 100) * 30));
    const cpuUsage = Math.min(95, Math.round(45 + (cpuScore / 100) * 40));
    const ramUsage = Math.min(90, Math.round(30 + (ramScore / 100) * 50));
    const storageUsage = Math.min(90, Math.round(40 + (storageScore / 100) * 40));
    const motherboardUsage = Math.min(85, Math.round(35 + (motherboardScore / 100) * 40));
    const psuUsage = Math.min(80, Math.round(30 + (psuScore / 100) * 40));
    
    // Smart upgrade suggestions - suggest parts that are slightly better (1.5-2x price) than current
    const getUpgradeSuggestion = (usage, type, currentPart) => {
        if (!currentPart) return 'Select a component to see upgrade suggestions';
        
        const currentPrice = currentPart.price || 50;
        const currentBrand = currentPart.brand || '';
        const currentName = currentPart.name || '';
        const currentScore = currentPart.score || 50;
        
        // Calculate target upgrade price (1.5x to 2x current price)
        const minUpgradePrice = currentPrice * 1.5;
        const maxUpgradePrice = currentPrice * 2.0;
        
        // Always show upgrade suggestions for any percentage
        if (usage >= 0) {
            switch(type) {
                case 'gpu': 
                    if (currentBrand.toLowerCase() === 'nvidia') {
                        // Find a GPU in the upgrade range
                        const upgradeGpu = PARTS_DB.gpu.find(g => 
                            g.price >= minUpgradePrice && 
                            g.price <= maxUpgradePrice && 
                            g.brand?.toLowerCase() === 'nvidia'
                        ) || PARTS_DB.gpu.find(g => 
                            g.price >= minUpgradePrice && 
                            g.brand?.toLowerCase() === 'nvidia'
                        );
                        if (upgradeGpu) {
                            return `To improve your gaming performance, upgrade your GPU to ${upgradeGpu.name} (₱${Math.round(upgradeGpu.price * USD_TO_PHP).toLocaleString()})`;
                        }
                        return 'To improve your gaming performance, upgrade your GPU to a better model';
                    } else {
                        const upgradeGpu = PARTS_DB.gpu.find(g => 
                            g.price >= minUpgradePrice && 
                            g.price <= maxUpgradePrice && 
                            g.brand?.toLowerCase() === 'amd'
                        ) || PARTS_DB.gpu.find(g => 
                            g.price >= minUpgradePrice && 
                            g.brand?.toLowerCase() === 'amd'
                        );
                        if (upgradeGpu) {
                            return `To improve your gaming performance, upgrade your GPU to ${upgradeGpu.name} (₱${Math.round(upgradeGpu.price * USD_TO_PHP).toLocaleString()})`;
                        }
                        return 'To improve your gaming performance, upgrade your GPU to a better model';
                    }
                case 'cpu':
                    if (currentBrand.toLowerCase() === 'intel') {
                        const upgradeCpu = PARTS_DB.cpu.find(c => 
                            c.price >= minUpgradePrice && 
                            c.price <= maxUpgradePrice && 
                            c.brand?.toLowerCase() === 'intel' &&
                            c.socket === currentPart.socket
                        ) || PARTS_DB.cpu.find(c => 
                            c.price >= minUpgradePrice && 
                            c.brand?.toLowerCase() === 'intel' &&
                            c.socket === currentPart.socket
                        );
                        if (upgradeCpu) {
                            return `To improve your multitasking and FPS, upgrade your CPU to ${upgradeCpu.name} (₱${Math.round(upgradeCpu.price * USD_TO_PHP).toLocaleString()})`;
                        }
                        return 'To improve your multitasking and FPS, upgrade your CPU to a better model';
                    } else {
                        const upgradeCpu = PARTS_DB.cpu.find(c => 
                            c.price >= minUpgradePrice && 
                            c.price <= maxUpgradePrice && 
                            c.brand?.toLowerCase() === 'amd' &&
                            c.socket === currentPart.socket
                        ) || PARTS_DB.cpu.find(c => 
                            c.price >= minUpgradePrice && 
                            c.brand?.toLowerCase() === 'amd' &&
                            c.socket === currentPart.socket
                        );
                        if (upgradeCpu) {
                            return `To improve your multitasking and FPS, upgrade your CPU to ${upgradeCpu.name} (₱${Math.round(upgradeCpu.price * USD_TO_PHP).toLocaleString()})`;
                        }
                        return 'To improve your multitasking and FPS, upgrade your CPU to a better model';
                    }
                case 'ram':
                    const upgradeRam = PARTS_DB.ram.find(r => 
                        r.price >= minUpgradePrice && r.price <= maxUpgradePrice
                    ) || PARTS_DB.ram.find(r => r.price >= minUpgradePrice);
                    if (upgradeRam) {
                        return `To improve your multitasking, upgrade your RAM to ${upgradeRam.name} (₱${Math.round(upgradeRam.price * USD_TO_PHP).toLocaleString()})`;
                    }
                    return 'To improve your multitasking, upgrade your RAM capacity';
                case 'storage':
                    // Prioritize SSD over HDD for performance
                    const upgradeStorageSsd = PARTS_DB.storage.find(s => 
                        s.price >= minUpgradePrice && 
                        s.price <= maxUpgradePrice &&
                        (s.specs?.toLowerCase().includes('ssd') || s.specs?.toLowerCase().includes('nvme'))
                    );
                    const upgradeStorage = upgradeStorageSsd || PARTS_DB.storage.find(s => 
                        s.price >= minUpgradePrice && s.price <= maxUpgradePrice
                    ) || PARTS_DB.storage.find(s => 
                        s.price >= minUpgradePrice &&
                        (s.specs?.toLowerCase().includes('ssd') || s.specs?.toLowerCase().includes('nvme'))
                    );
                    if (upgradeStorage) {
                        return `To improve your load times, upgrade your storage to ${upgradeStorage.name} (₱${Math.round(upgradeStorage.price * USD_TO_PHP).toLocaleString()})`;
                    }
                    return 'To improve your load times, upgrade your storage to SSD';
                case 'motherboard':
                    const upgradeMb = PARTS_DB.motherboard.find(m => 
                        m.price >= minUpgradePrice && m.price <= maxUpgradePrice
                    ) || PARTS_DB.motherboard.find(m => m.price >= minUpgradePrice);
                    if (upgradeMb) {
                        return `To improve your features, upgrade your motherboard to ${upgradeMb.name} (₱${Math.round(upgradeMb.price * USD_TO_PHP).toLocaleString()})`;
                    }
                    return 'To improve your expandability, upgrade your motherboard';
                case 'psu':
                    const upgradePsu = PARTS_DB.psu.find(p => 
                        p.price >= minUpgradePrice && p.price <= maxUpgradePrice
                    ) || PARTS_DB.psu.find(p => p.price >= minUpgradePrice);
                    if (upgradePsu) {
                        return `To improve your headroom, upgrade your PSU to ${upgradePsu.name} (₱${Math.round(upgradePsu.price * USD_TO_PHP).toLocaleString()})`;
                    }
                    return 'To improve your headroom, upgrade your PSU wattage';
                default: return '';
            }
        }
        return 'Your ' + type + ' is performing excellently for your build!';
    };
    
    const gpuSuggestion = getUpgradeSuggestion(gpuUsage, 'gpu', currentBuild.gpu);
    const cpuSuggestion = getUpgradeSuggestion(cpuUsage, 'cpu', currentBuild.cpu);
    const ramSuggestion = getUpgradeSuggestion(ramUsage, 'ram', currentBuild.ram);
    const storageSuggestion = getUpgradeSuggestion(storageUsage, 'storage', currentBuild.storage);
    const motherboardSuggestion = getUpgradeSuggestion(motherboardScore, 'motherboard', currentBuild.motherboard);
    const psuSuggestion = getUpgradeSuggestion(psuScore, 'psu', currentBuild.psu);
    
    // Component details for the detailed view with performance explanations
    const cpuName = currentBuild.cpu ? currentBuild.cpu.name : 'Not selected';
    const gpuName = currentBuild.gpu ? currentBuild.gpu.name : 'Not selected';
    const ramName = currentBuild.ram ? currentBuild.ram.name : 'Not selected';
    const storageName = currentBuild.storage ? currentBuild.storage.name : 'Not selected';
    const motherboardName = currentBuild.motherboard ? currentBuild.motherboard.name : 'Not selected';
    const psuName = currentBuild.psu ? currentBuild.psu.name : 'Not selected';
    
    // Performance explanations for each component
    const cpuExplanation = currentBuild.cpu ? 
        (currentBuild.cpu.cores >= 8 ? 'Excellent for multitasking and heavy workloads. Handles multiple applications smoothly.' :
         currentBuild.cpu.cores >= 6 ? 'Good balance for gaming and productivity. Can handle most tasks efficiently.' :
         'Basic performance for everyday tasks. Suitable for light gaming and office work.') :
        'Select a processor to see performance details.';
    
    const gpuExplanation = currentBuild.gpu ?
        (currentBuild.gpu.score >= 80 ? 'Outstanding gaming performance. Handles latest games at high settings and supports ray tracing.' :
         currentBuild.gpu.score >= 60 ? 'Great for 1440p gaming and content creation. Good FPS in most modern games.' :
         currentBuild.gpu.score >= 40 ? 'Capable of 1080p gaming. Good for casual gaming and graphics work.' :
         'Entry-level graphics. Suitable for basic gaming and everyday graphics.') :
        'Select a graphics card to see performance details.';
    
    const ramExplanation = currentBuild.ram ?
        (currentBuild.ram.capacity >= 32 ? 'Excellent for heavy multitasking and content creation. No memory bottlenecks.' :
         currentBuild.ram.capacity >= 16 ? 'Good for gaming and moderate multitasking. Smooth performance for most users.' :
         currentBuild.ram.capacity >= 8 ? 'Minimum for modern gaming. May limit performance in demanding applications.' :
         'Limited capacity. May cause slowdowns with multiple applications.') :
        'Select memory to see performance details.';
    
    const storageExplanation = currentBuild.storage ?
        (currentBuild.storage.specs.includes('PCIe 4.0') || currentBuild.storage.specs.includes('990 Pro') || currentBuild.storage.specs.includes('SN850X') ?
            'Blazing fast load times. Significantly reduces game loading and file transfer speeds.' :
         currentBuild.storage.specs.includes('PCIe 3.0') || currentBuild.storage.specs.includes('NVMe') ?
            'Fast storage solution. Quick boot times and fast file access.' :
         currentBuild.storage.specs.includes('SATA') || currentBuild.storage.specs.includes('SSD') ?
            'Solid state storage. Faster than HDD but slower than NVMe.' :
            'Traditional hard drive. Slower but offers large storage capacity.') :
        'Select storage to see performance details.';
    
    const motherboardExplanation = currentBuild.motherboard ?
        (currentBuild.motherboard.specs.includes('Z790') || currentBuild.motherboard.specs.includes('X670E') || currentBuild.motherboard.specs.includes('Z690') ?
            'High-end platform with latest features. Supports overclocking and fast memory.' :
         currentBuild.motherboard.specs.includes('B660') || currentBuild.motherboard.specs.includes('B650') || currentBuild.motherboard.specs.includes('Z590') ?
            'Mid-range board with good features. Suitable for most gaming builds.' :
            'Budget-friendly option. Basic features for everyday computing.') :
        'Select a motherboard to see performance details.';
    
    const psuExplanation = currentBuild.psu ?
        (currentBuild.psu.wattage >= 850 ?
            (currentBuild.psu.specs.includes('Platinum') || currentBuild.psu.specs.includes('Titanium') ?
                'Premium efficiency with ample headroom. Supports high-end components and future upgrades.' :
                'High wattage for powerful builds. Handles GPUs like RTX 4090 with room to spare.') :
         currentBuild.psu.wattage >= 650 ?
            'Good balance of power and efficiency. Suitable for mid-range to high-end gaming.' :
            'Basic power supply. May limit GPU upgrades. Consider upgrading for better headroom.') :
        'Select a power supply to see performance details.';
    
    const resolution = '1080p';
    let gamesHTML = '';
    GAMES.forEach(game => {
        const fpsData = calculateGameFPS(game, resolution, cpuScore, gpuScore);
        const grade = getGrade(fpsData.high);
        const fpsPercent = Math.min(100, (fpsData.high / 200) * 100);
        const recommended = (grade === 'S' || grade === 'A') ? '<span class="recommended-badge">Recommended</span>' : '';
        
        gamesHTML += `
            <div class="game-card" data-game="${game.id}">
                <div class="game-header">
                    <span class="game-name">${game.name}</span>
                    <div class="game-grade">
                        <span class="game-fps">${fpsData.high} <span>FPS</span></span>
                        <span class="grade-badge grade-${grade.toLowerCase()}">${grade}</span>
                    </div>
                </div>
                <div class="fps-bar"><div class="fps-bar-fill" style="width: ${fpsPercent}%"></div></div>
                <div class="game-details">
                    <div class="settings-grid">
                        <div class="setting-item">
                            <div class="setting-name">Low</div>
                            <div class="setting-fps" style="color: #5dab7a">${fpsData.low} FPS</div>
                        </div>
                        <div class="setting-item">
                            <div class="setting-name">Medium</div>
                            <div class="setting-fps" style="color: #6b8ec4">${fpsData.med} FPS</div>
                        </div>
                        <div class="setting-item">
                            <div class="setting-name">High ${grade === 'A' || grade === 'S' ? recommended : ''}</div>
                            <div class="setting-fps" style="color: #f59e0b">${fpsData.high} FPS</div>
                        </div>
                        <div class="setting-item">
                            <div class="setting-name">Ultra</div>
                            <div class="setting-fps" style="color: #c26b6b">${fpsData.ultra} FPS</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });

    if (!performanceSummaryEl) return;
    performanceSummaryEl.innerHTML = `
        <div class="results-header inline">
            <div class="score-circle">
                <svg width="140" height="140" viewBox="0 0 140 140">
                    <circle class="score-circle-bg" cx="70" cy="70" r="60"/>
                    <circle class="score-circle-progress" cx="70" cy="70" r="60" id="scoreProgress"/>
                </svg>
                <div class="score-value" id="scoreValue">0</div>
            </div>
            <div class="results-info">
                <span class="performance-tier ${tier.class}">${tier.name}</span>
                <div class="tier-name" style="color: ${tier.color}">Performance Tier</div>
                <div class="bottleneck-warning ${bottleneck.type === 'none' ? 'bottleneck-none' : ''}">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                    </svg>
                    ${bottleneck.message}
                </div>
            </div>
        </div>
        
        <div class="hardware-usage inline">
            <div class="usage-item">
                <div class="usage-label">GPU Usage</div>
                <div class="usage-bar"><div class="usage-fill gpu" style="width: ${gpuUsage}%"></div></div>
                <div class="usage-value">${gpuUsage}%</div>
                <div class="usage-suggestion">${gpuSuggestion}</div>
            </div>
            <div class="usage-item">
                <div class="usage-label">CPU Usage</div>
                <div class="usage-bar"><div class="usage-fill cpu" style="width: ${cpuUsage}%"></div></div>
                <div class="usage-value">${cpuUsage}%</div>
                <div class="usage-suggestion">${cpuSuggestion}</div>
            </div>
            <div class="usage-item">
                <div class="usage-label">RAM Usage</div>
                <div class="usage-bar"><div class="usage-fill ram" style="width: ${ramUsage}%"></div></div>
                <div class="usage-value">${ramUsage}%</div>
                <div class="usage-suggestion">${ramSuggestion}</div>
            </div>
            <div class="usage-item">
                <div class="usage-label">Storage</div>
                <div class="usage-bar"><div class="usage-fill storage" style="width: ${storageUsage}%"></div></div>
                <div class="usage-value">${storageScore}</div>
                <div class="usage-suggestion">${storageSuggestion}</div>
            </div>
            <div class="usage-item">
                <div class="usage-label">Motherboard</div>
                <div class="usage-bar"><div class="usage-fill motherboard" style="width: ${motherboardScore}%"></div></div>
                <div class="usage-value">${motherboardScore}</div>
                <div class="usage-suggestion">${motherboardSuggestion}</div>
            </div>
            <div class="usage-item">
                <div class="usage-label">PSU</div>
                <div class="usage-bar"><div class="usage-fill psu" style="width: ${psuScore}%"></div></div>
                <div class="usage-value">${psuScore}</div>
                <div class="usage-suggestion">${psuSuggestion}</div>
            </div>
        </div>
        
        <div class="detailed-component-view">
            <h4>Component Performance Details</h4>
            <div class="component-detail-grid">
                <div class="component-detail-item">
                    <div class="detail-label">Processor</div>
                    <div class="detail-value">${cpuName}</div>
                    <div class="detail-score">Score: ${cpuScore}</div>
                    <div class="detail-explanation">${cpuExplanation}</div>
                </div>
                <div class="component-detail-item">
                    <div class="detail-label">Graphics Card</div>
                    <div class="detail-value">${gpuName}</div>
                    <div class="detail-score">Score: ${gpuScore}</div>
                    <div class="detail-explanation">${gpuExplanation}</div>
                </div>
                <div class="component-detail-item">
                    <div class="detail-label">Memory (RAM)</div>
                    <div class="detail-value">${ramName}</div>
                    <div class="detail-score">Score: ${ramScore}</div>
                    <div class="detail-explanation">${ramExplanation}</div>
                </div>
                <div class="component-detail-item">
                    <div class="detail-label">Storage</div>
                    <div class="detail-value">${storageName}</div>
                    <div class="detail-score">Score: ${storageScore}</div>
                    <div class="detail-explanation">${storageExplanation}</div>
                </div>
                <div class="component-detail-item">
                    <div class="detail-label">Motherboard</div>
                    <div class="detail-value">${motherboardName}</div>
                    <div class="detail-score">Score: ${motherboardScore}</div>
                    <div class="detail-explanation">${motherboardExplanation}</div>
                </div>
                <div class="component-detail-item">
                    <div class="detail-label">Power Supply</div>
                    <div class="detail-value">${psuName}</div>
                    <div class="detail-score">Score: ${psuScore}</div>
                    <div class="detail-explanation">${psuExplanation}</div>
                </div>
            </div>
        </div>
        
        <div class="monitor-recommendation">
            <h4>Recommended Monitor</h4>
            <p>${monitorRec}</p>
        </div>
        
        <div class="games-section">
            <h4>Game Performance @ 1080p (High)</h4>
            ${gamesHTML}
        </div>
    `;
    
    setTimeout(() => {
        const progress = document.getElementById('scoreProgress');
        const scoreValue = document.getElementById('scoreValue');
        const offset = 377 - (377 * score) / 100;
        progress.style.strokeDashoffset = offset;
        
        let current = 0;
        const interval = setInterval(() => {
            current += 2;
            if (current >= score) {
                current = score;
                clearInterval(interval);
            }
            scoreValue.textContent = current;
        }, 20);
    }, 100);
    
    document.querySelectorAll('.games-section .game-card').forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('expanded');
        });
    });
}

function openBenchmarkModal() {
    benchmarkModal.classList.add('open');
    benchmarkLoading.classList.remove('active');
    benchmarkResults.classList.remove('active');
}

function closeBenchmarkModal() {
    benchmarkModal.classList.remove('open');
}

// Event Listeners
modalOverlay.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });
modalClose.addEventListener('click', closeModal);

// Details modal event listeners
const detailsModal = document.getElementById('details-modal');
if (detailsModal) {
    detailsModal.addEventListener('click', (e) => { 
        if (e.target === detailsModal) closeDetailsModal(); 
    });
}

// Run Stress Test button
if (runStressTestBtn) {
    runStressTestBtn.addEventListener('click', runStressTest);
}

if (resetBuildBtn) resetBuildBtn.addEventListener('click', resetBuild);

// Build History modal event listeners
const historyModal = document.getElementById('history-modal');
if (historyModal) {
    historyModal.addEventListener('click', (e) => { 
        if (e.target === historyModal) closeHistoryModal(); 
    });
}

// Add keyboard support for closing modals
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
        closeHistoryModal();
        closeDetailsModal();
    }
});

if (modalSearchEl) {
    modalSearchEl.addEventListener('input', () => {
        applyModalFilters();
    });
}

if (modalBrandFilterEl) {
    modalBrandFilterEl.addEventListener('change', () => {
        applyModalFilters();
    });
}

if (modalSortEl) {
    modalSortEl.addEventListener('change', () => {
        if (!currentModalCategory) return;
        const options = sortModalOptions(currentModalOptions);
        renderModalOptions(currentModalCategory, options);
    });
}

if (autoBuildBtn) {
    autoBuildBtn.addEventListener('click', () => {
        const raw = budgetInputEl ? Number(budgetInputEl.value) : 0;
        if (!raw || raw <= 0) {
            showNotification('Please enter a valid budget in PHP.', 'warning');
            return;
        }
        buildWithinBudgetPHP(raw);
        showNotification('Auto build completed!', 'success');
    });
}

// Initialize
function init() {
    // Start with empty build - user selects parts
    currentBuild = {
        cpu: null,
        gpu: null,
        ram: null,
        storage: null,
        motherboard: null,
        psu: null
    };
    renderPartsList();
    renderBuildSummary();
    renderCompatibilityBanner();
    // Performance panel starts hidden, shown after running stress test
    // Ensure persisted build stays in sync (and repairs older/invalid storage)
    saveBuildToStorage();
    
    // Add hover event listeners to SVG component zones
    const componentZones = ['zone-cpu', 'zone-gpu', 'zone-ram', 'zone-storage', 'zone-psu', 'zone-motherboard'];
    const categoryMap = {
        'zone-cpu': 'cpu',
        'zone-gpu': 'gpu',
        'zone-ram': 'ram',
        'zone-storage': 'storage',
        'zone-psu': 'psu',
        'zone-motherboard': 'motherboard'
    };
    
    componentZones.forEach(zoneId => {
        const zone = document.getElementById(zoneId);
        if (zone) {
            zone.style.cursor = 'pointer';
            zone.addEventListener('mouseenter', () => {
                const category = categoryMap[zoneId];
                activeCategory = category;
                highlightComponent(category);
            });
            zone.addEventListener('mouseleave', () => {
                activeCategory = null;
                highlightComponent(null);
            });
            // Click to open modal
            zone.addEventListener('click', () => {
                const category = categoryMap[zoneId];
                openModal(category);
            });
        }
    });
}

// ========================================
// INCOMPATIBLE COMPONENT TOOLTIP
// ========================================

let incompatibilityTooltip = null;

function createIncompatibilityTooltip() {
    if (incompatibilityTooltip) return incompatibilityTooltip;
    
    const tooltip = document.createElement('div');
    tooltip.className = 'incompatibility-tooltip';
    tooltip.id = 'incompatibility-tooltip';
    tooltip.innerHTML = `
        <div class="incompatibility-tooltip-title">Incompatible</div>
        <div class="incompatibility-tooltip-message"></div>
    `;
    tooltip.style.display = 'none';
    tooltip.style.position = 'fixed';
    tooltip.style.zIndex = '9999';
    document.body.appendChild(tooltip);
    incompatibilityTooltip = tooltip;
    
    if (!incompatibilityTooltip) {
        console.warn('IncompatibilityTooltip: Failed to create tooltip element');
    }
    return tooltip;
}

function showIncompatibilityTooltip(event, message) {
    console.log('IncompatibilityTooltip: show called with message:', message);
    
    if (!message) {
        console.warn('IncompatibilityTooltip: No incompatibility reason provided');
        return;
    }
    
    const tooltip = createIncompatibilityTooltip();
    const messageEl = tooltip.querySelector('.incompatibility-tooltip-message');
    messageEl.textContent = message;
    
    tooltip.style.display = 'block';
    
    // Position tooltip at cursor with offset
    const offsetX = 15;
    const offsetY = 15;
    let left = event.clientX + offsetX;
    let top = event.clientY + offsetY;
    
    // Ensure tooltip stays inside viewport
    const tooltipRect = tooltip.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    if (left + tooltipRect.width > viewportWidth) {
        left = event.clientX - tooltipRect.width - offsetX;
    }
    if (top + tooltipRect.height > viewportHeight) {
        top = event.clientY - tooltipRect.height - offsetX;
    }
    
    tooltip.style.left = left + 'px';
    tooltip.style.top = top + 'px';
    
    // Force reflow for transition
    tooltip.offsetHeight;
    tooltip.classList.add('visible');
    
    console.log('IncompatibilityTooltip: Tooltip should now be visible at', left, top);
}

function moveIncompatibilityTooltip(event) {
    if (!incompatibilityTooltip || !incompatibilityTooltip.classList.contains('visible')) return;
    
    const offsetX = 15;
    const offsetY = 15;
    let left = event.clientX + offsetX;
    let top = event.clientY + offsetY;
    
    // Ensure tooltip stays inside viewport
    const tooltipRect = incompatibilityTooltip.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    if (left + tooltipRect.width > viewportWidth) {
        left = event.clientX - tooltipRect.width - offsetX;
    }
    if (top + tooltipRect.height > viewportHeight) {
        top = event.clientY - tooltipRect.height - offsetX;
    }
    
    incompatibilityTooltip.style.left = left + 'px';
    incompatibilityTooltip.style.top = top + 'px';
}

function hideIncompatibilityTooltip() {
    if (incompatibilityTooltip) {
        incompatibilityTooltip.classList.remove('visible');
        setTimeout(() => {
            if (incompatibilityTooltip && !incompatibilityTooltip.classList.contains('visible')) {
                incompatibilityTooltip.style.display = 'none';
            }
        }, 200);
    }
}

// Initialize tooltip event listeners on modal options
function initIncompatibilityTooltips() {
    // Use setTimeout to ensure DOM is fully rendered
    setTimeout(() => {
        const modalOptions = document.querySelector('.modal-options');
        if (!modalOptions) {
            console.warn('IncompatibilityTooltip: modal-options container not found');
            return;
        }
        
        // Force find ALL incompatible elements using querySelectorAll with data attribute
        const allIncompatible = modalOptions.querySelectorAll('[data-incompatible="true"], .option-card.incompatible');
        
        console.log('IncompatibilityTooltip: Found incompatible elements:', allIncompatible.length);
        
        allIncompatible.forEach((element, index) => {
            // Ensure data attributes are set
            const card = element.classList.contains('option-card') ? element : element.closest('.option-card');
            if (card) {
                card.setAttribute('data-incompatible', 'true');
                const reason = card.dataset.incompatibilityReason || card.dataset.reason;
                if (reason) {
                    card.setAttribute('data-reason', reason);
                    element.setAttribute('data-reason', reason);
                }
                
                console.log('IncompatibilityTooltip: Attaching to element', index, 'reason:', reason);
                
                // Remove existing listeners to avoid duplicates
                element.removeEventListener('mouseenter', handleIncompatibleHover);
                element.removeEventListener('mousemove', moveIncompatibilityTooltip);
                element.removeEventListener('mouseleave', hideIncompatibilityTooltip);
                
                // Add new listeners
                element.addEventListener('mouseenter', handleIncompatibleHover);
                element.addEventListener('mousemove', moveIncompatibilityTooltip);
                element.addEventListener('mouseleave', hideIncompatibilityTooltip);
            }
        });
        
        // Also attach to status badges specifically
        const statusBadges = modalOptions.querySelectorAll('.option-status.incompat');
        statusBadges.forEach((badge, index) => {
            badge.setAttribute('data-incompatible', 'true');
            const card = badge.closest('.option-card');
            const reason = card?.dataset?.incompatibilityReason || card?.dataset?.reason;
            if (reason) {
                badge.setAttribute('data-reason', reason);
            }
            
            console.log('IncompatibilityTooltip: Attaching to badge', index, 'reason:', reason);
            
            badge.removeEventListener('mouseenter', handleIncompatibleHover);
            badge.removeEventListener('mousemove', moveIncompatibilityTooltip);
            badge.removeEventListener('mouseleave', hideIncompatibilityTooltip);
            
            badge.addEventListener('mouseenter', handleIncompatibleHover);
            badge.addEventListener('mousemove', moveIncompatibilityTooltip);
            badge.addEventListener('mouseleave', hideIncompatibilityTooltip);
        });
    }, 100); // Small delay to ensure DOM is ready
}

function handleIncompatibleHover(event) {
    const target = event.currentTarget;
    console.log('IncompatibilityTooltip: Hover triggered on', target);
    
    const reason = target.dataset.reason || target.closest('.option-card')?.dataset?.incompatibilityReason;
    console.log('IncompatibilityTooltip: Reason found:', reason);
    
    if (reason) {
        showIncompatibilityTooltip(event, reason);
    } else {
        console.warn('IncompatibilityTooltip: No reason found for incompatible component');
    }
}

// Run init when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}