<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $products = [
            // Figuras
            ['name' => 'Figura Goku Ultra Instinct', 'description' => 'Figura de colección de Goku en modo Ultra Instinto. 28cm de altura, acabado premium con base iluminada.', 'price' => 89.99, 'category' => 'figuras', 'stock' => 12, 'featured' => true],
            ['name' => 'Figura Dark Souls — Caballero Oscuro', 'description' => 'Réplica detallada del Caballero Oscuro de Dark Souls. Material resina, pintado a mano, 22cm.', 'price' => 74.99, 'category' => 'figuras', 'stock' => 8, 'featured' => false],
            ['name' => 'Nendoroid Zelda (Tears of the Kingdom)', 'description' => 'Nendoroid oficial de Zelda con múltiples accesorios intercambiables y base articulada.', 'price' => 49.99, 'category' => 'figuras', 'stock' => 20, 'featured' => true],
            ['name' => 'Figura Kratos & Atreus', 'description' => 'Figura diorama de Kratos y Atreus de God of War. 35cm, edición limitada numerada.', 'price' => 129.99, 'category' => 'figuras', 'stock' => 5, 'featured' => false],

            // Juegos de mesa
            ['name' => 'Catan (Edición Aniversario)', 'description' => 'El clásico juego de mesa de construcción y comercio. Edición especial 30 aniversario con piezas en madera premium.', 'price' => 54.99, 'category' => 'juegos-de-mesa', 'stock' => 15, 'featured' => true],
            ['name' => 'Gloomhaven: Jaws of the Lion', 'description' => 'Juego de aventuras tácticas cooperativo. Versión de entrada a Gloomhaven, 25 escenarios incluidos.', 'price' => 44.99, 'category' => 'juegos-de-mesa', 'stock' => 10, 'featured' => false],
            ['name' => 'Dixit', 'description' => 'Juego de cartas narrativo y creativo para toda la familia. Incluye 84 cartas ilustradas.', 'price' => 29.99, 'category' => 'juegos-de-mesa', 'stock' => 25, 'featured' => false],
            ['name' => 'Pandemic Legacy: Temporada 1', 'description' => 'El juego cooperativo de supervivencia más premiado. Campaña de 12 meses con historia evolutiva.', 'price' => 59.99, 'category' => 'juegos-de-mesa', 'stock' => 7, 'featured' => true],

            // Manga & Cómics
            ['name' => 'One Piece Box Set Vol. 1-23', 'description' => 'Colección completa de los primeros 23 volúmenes de One Piece en caja coleccionista.', 'price' => 119.99, 'category' => 'manga-comics', 'stock' => 6, 'featured' => true],
            ['name' => 'Berserk Vol. 1', 'description' => 'El primer volumen del manga oscuro más aclamado de la historia. Edición española de Norma Editorial.', 'price' => 9.99, 'category' => 'manga-comics', 'stock' => 30, 'featured' => false],
            ['name' => 'Batman: The Dark Knight Returns', 'description' => 'La novela gráfica que redefinió a Batman. Edición de lujo con páginas adicionales y bocetos originales.', 'price' => 24.99, 'category' => 'manga-comics', 'stock' => 14, 'featured' => false],
            ['name' => 'Vinland Saga Vol. 1-5 Pack', 'description' => 'Pack de los primeros 5 volúmenes del manga de vikingos de Makoto Yukimura.', 'price' => 44.99, 'category' => 'manga-comics', 'stock' => 9, 'featured' => true],

            // Gaming
            ['name' => 'Mando Pro Controller (Negro Mate)', 'description' => 'Mando de alta precisión compatible con PC y consolas. Gatillos adaptables y vibración HD.', 'price' => 69.99, 'category' => 'gaming', 'stock' => 18, 'featured' => false],
            ['name' => 'Mousepad XXL — Dark Fantasy', 'description' => 'Mousepad de escritorio completo 90x40cm con diseño de fantasía oscura. Base antideslizante.', 'price' => 19.99, 'category' => 'gaming', 'stock' => 40, 'featured' => false],
            ['name' => 'Auriculares Gaming RGB 7.1', 'description' => 'Sonido envolvente 7.1, micrófono retráctil con cancelación de ruido, iluminación RGB personalizable.', 'price' => 59.99, 'category' => 'gaming', 'stock' => 11, 'featured' => true],

            // Merchandise
            ['name' => 'Camiseta "I Pause My Game To Be Here"', 'description' => 'Camiseta de algodón 100% con mensaje gamer. Disponible en tallas S-XXL.', 'price' => 19.99, 'category' => 'merchandise', 'stock' => 50, 'featured' => false],
            ['name' => 'Taza Hogwarts Express', 'description' => 'Taza cerámica 350ml con diseño del Expreso de Hogwarts. Apta para lavavajillas.', 'price' => 12.99, 'category' => 'merchandise', 'stock' => 35, 'featured' => false],
            ['name' => 'Mochila Gaming NerdVault Edition', 'description' => 'Mochila 30L con compartimento acolchado para portátil, diseño pixel art exclusivo NerdVault.', 'price' => 49.99, 'category' => 'merchandise', 'stock' => 16, 'featured' => true],

            // Rol & TCG
            ['name' => 'Dungeons & Dragons — Starter Set', 'description' => 'Kit de inicio para D&D 5ª edición. Incluye dados, fichas de personaje y aventura de campaña.', 'price' => 19.99, 'category' => 'rol-tcg', 'stock' => 22, 'featured' => true],
            ['name' => 'Magic: The Gathering — Bundle Duskmourn', 'description' => 'Bundle de la última expansión con 8 sobres, 1 carta foil, dados de vida y caja coleccionista.', 'price' => 39.99, 'category' => 'rol-tcg', 'stock' => 13, 'featured' => false],
            ['name' => 'Dados de Resina — Set Dracónico (7 dados)', 'description' => 'Set de 7 dados de resina con inclusiones metálicas doradas. Diseño inspirado en dragones.', 'price' => 14.99, 'category' => 'rol-tcg', 'stock' => 45, 'featured' => false],
        ];

        foreach ($products as $product) {
            Product::create($product);
        }
    }
}
