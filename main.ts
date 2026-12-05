import { mkdirSync, writeFileSync } from "node:fs";

// "Surat untuk Matahari" — a letter to the sun. Writes the story verbatim.
const story = `Setiap pagi, seorang gadis kecil meletakkan sepucuk surat di jendela untuk ibunya yang telah tiada.

"Aku sudah bisa mengikat tali sepatuku sendiri," tulisnya. "Aku juga tidak takut gelap lagi."

Suatu pagi, hujan turun deras. Angin menerbangkan surat itu ke langit, melewati sawah, sungai, dan gunung.

Seekor burung putih menangkapnya dan membawanya ke sebuah pohon tua di puncak bukit.

Di sana, cahaya matahari menembus awan dan menyinari surat kecil itu.

Gadis itu mendongak, tersenyum, lalu berbisik, "Ibu, hari ini matahari membalas suratku."

Untuk pertama kalinya, ia tidak menunggu surat balasan lagi. Ia tahu cintanya tidak pernah pergi.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", story, "utf8");
