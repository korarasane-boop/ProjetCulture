<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;
use Laravel\Fortify\Features;

class PatrimoineController extends Controller
{
    public function __invoke(): Response
    {
        $hero = [
            'eyebrow' => 'Memoires vivantes',
            'title' => 'Patrimoine & Legendes du Benin',
            'subtitle' => 'Itineraires sonores, architectures royales et rites ancestraux.',
            'description' => "Explorez des sites parfois invisibles sur les cartes officielles : palais improvables, couvents caches et places rituelles ou les voix continuent de circuler.",
            'cover' => '/images/folder-1/image4.jpg',
            'gallery' => [
                '/images/folder-1/image6.jpg',
                '/images/folder-1/image7.jpg',
                '/images/folder-1/image11.jpg',
            ],
            'stats' => [
                ['label' => 'Sites cartographies', 'value' => 148, 'helper' => 'Mises a jour terrain 2025'],
                ['label' => 'Temoignages sonores', 'value' => 63, 'helper' => 'Collectes communautaires'],
                ['label' => 'Itineraires actifs', 'value' => 12, 'helper' => 'Dans 6 regions'],
            ],
            'cta' => [
                ['label' => 'Explorer les parcours', 'href' => '/contribuer'],
                ['label' => 'Voir les cartes', 'href' => '/ressources'],
            ],
        ];

        $collections = [
            'title' => 'Parcours immersifs',
            'description' => 'Chaque collection assemble archives, captations et indications pratiques pour redonner vie aux lieux.',
            'items' => [
                [
                    'id' => 1,
                    'title' => 'Palais royaux d\'Abomey',
                    'excerpt' => 'Broderies, bas-reliefs et traces sonores retracant la lignee des rois Agadja a Glele.',
                    'image' => '/images/folder-2/image3.jpg',
                    'location' => 'Abomey, Zou',
                    'period' => 'XVIIe siecle',
                    'category' => 'Architecture',
                    'themes' => ['Architecture', 'Royautes'],
                ],
                [
                    'id' => 2,
                    'title' => 'Routes du sel et des coquillages',
                    'excerpt' => 'Des ports de Ouidah aux carrieres interieures, cartographie sensorielle des echanges.',
                    'image' => '/images/folder-2/image6.jpg',
                    'location' => 'Ouidah, Mono',
                    'period' => 'XVIIIe siecle',
                    'category' => 'Commerce',
                    'themes' => ['Echanges', 'Littoral'],
                ],
                [
                    'id' => 3,
                    'title' => 'Masques Guelede de Savalou',
                    'excerpt' => 'Costumes, chants et pas codifies relies aux societes de femmes initiees.',
                    'image' => '/images/folder-2/image9.jpg',
                    'location' => 'Savalou, Collines',
                    'period' => 'Rituels contemporains',
                    'category' => 'Rituels',
                    'themes' => ['Masques', 'Transmission'],
                ],
            ],
        ];

        $timeline = [
            'title' => 'Chroniques et restitutions',
            'items' => [
                [
                    'year' => '1923',
                    'title' => 'Premiere mission photo a Porto-Novo',
                    'description' => 'Des plaques de verre documentent temples vodun et ateliers de bronze.',
                    'image' => '/images/folder-1/image12.jpg',
                ],
                [
                    'year' => '1960',
                    'title' => 'Cartes communautaires de Grand-Popo',
                    'description' => 'Les familles de passeurs dessinent les chenaux disparus dans les archives nationales.',
                    'image' => '/images/folder-1/image15.jpg',
                ],
                [
                    'year' => '1998',
                    'title' => 'Reconnaissance UNESCO du Guelede',
                    'description' => 'Les societes de masques obtiennent un statut protege et deviennent ambassadrices culturelles.',
                    'image' => '/images/folder-1/image18.jpg',
                ],
                [
                    'year' => '2024',
                    'title' => 'Programme de recits oraux collaboratifs',
                    'description' => '12 collectifs documentent les voix des gardiens de lieux et partagent les archives en licence libre.',
                    'image' => '/images/folder-1/image10.jpg',
                ],
            ],
        ];

        $gallery = [
            'title' => 'Fragments visuels',
            'items' => [
                ['image' => '/images/folder-3/image1.jpg', 'caption' => 'Masques Guelede en procession crepusculaire', 'location' => 'Savalou', 'theme' => 'Rituels'],
                ['image' => '/images/folder-3/image3.jpg', 'caption' => 'Steles gravees dans la lumiere d\'Agongointo', 'location' => 'Bohicon', 'theme' => 'Archeologie'],
                ['image' => '/images/folder-3/image4.jpg', 'caption' => 'Fibres tissees pour les parures royales', 'location' => 'Abomey', 'theme' => 'Textiles'],
                ['image' => '/images/folder-3/image5.jpg', 'caption' => 'Autel de la foret sacree de Kpasse', 'location' => 'Ouidah', 'theme' => 'Vodun'],
                ['image' => '/images/folder-3/image7.jpg', 'caption' => 'Tambours parlants repares', 'location' => 'Natitingou', 'theme' => 'Musique'],
                ['image' => '/images/folder-3/image9.jpg', 'caption' => 'Fresques sous calebasse a Porto-Novo', 'location' => 'Porto-Novo', 'theme' => 'Fresques'],
            ],
        ];

        $voices = [
            'title' => 'Paroles de gardiens',
            'items' => [
                [
                    'quote' => 'Un site ne vit que si les gens savent y retourner avec leurs histoires.',
                    'author' => 'Sonia Hounnou',
                    'role' => 'Conservatrice communautaire, Abomey',
                    'portrait' => '/images/folder-2/image7.jpg',
                ],
                [
                    'quote' => 'Cartographier, c\'est transmettre des gestes, des silences et des points cardinaux.',
                    'author' => 'Kossi Alapini',
                    'role' => 'Chercheur independant',
                    'portrait' => '/images/folder-2/image10.jpg',
                ],
                [
                    'quote' => 'Chaque masque retire de la malle raconte une negotiation entre visible et invisible.',
                    'author' => 'Adjovi Tchibozo',
                    'role' => 'Chef d\'atelier Guelede',
                    'portrait' => '/images/folder-2/image11.jpg',
                ],
            ],
        ];

        return Inertia::render('patrimoine', [
            'canRegister' => Features::enabled(Features::registration()),
            'hero' => $hero,
            'collections' => $collections,
            'timeline' => $timeline,
            'gallery' => $gallery,
            'voices' => $voices,
        ]);
    }
}
