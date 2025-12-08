<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use Inertia\Inertia;
use Inertia\Response;

class HeritageController extends Controller
{
    public function __invoke(): Response
    {
        $hero = [
            'title' => 'Patrimoine vivant',
            'subtitle' => 'Traces, voix et transmissions',
            'description' => 'Cartographions les chants, les masques et les archives orales qui traversent les generations entre le Pool, la Sangha et Kinshasa.',
            'featured_image' => '/images/folder-1/image1.jpg',
            'stats' => [
                ['label' => 'Objets catalogues', 'value' => '240+'],
                ['label' => 'Enregistrements', 'value' => '95 heures'],
                ['label' => 'Gardiens', 'value' => '38 collectifs'],
            ],
        ];

        $curations = [
            [
                'id' => 1,
                'title' => 'Masques Kifwebe',
                'category' => 'Objets rituels',
                'period' => 'XXe siecle',
                'description' => 'Sculpteur anonyme, bois et fibres. Transmission des codes de la societe Bwadi.',
                'image' => '/images/folder-1/image4.jpg',
                'tags' => ['Sculpture', 'Masques', 'Bois'],
            ],
            [
                'id' => 2,
                'title' => 'Carnets de Brazzaville',
                'category' => 'Archives sonores',
                'period' => '1963-1971',
                'description' => 'Collecte de chants de travail sur les rives du fleuve, numerisee en 2024.',
                'image' => '/images/folder-2/image3.jpg',
                'tags' => ['Audio', 'Chants', 'Fleuve'],
            ],
            [
                'id' => 3,
                'title' => 'Tissage Bakuba',
                'category' => 'Textiles',
                'period' => 'Fin XIXe',
                'description' => 'Raphia teint, motifs geometriques relies aux cycles agricoles.',
                'image' => '/images/folder-1/image9.jpg',
                'tags' => ['Textile', 'Raphia', 'Bakuba'],
            ],
            [
                'id' => 4,
                'title' => 'Chroniques radiophoniques',
                'category' => 'Narrations',
                'period' => '1980-1990',
                'description' => 'Magnetos issus du Studio Ngoma: memoires politiques et fables urbaines.',
                'image' => '/images/folder-2/image7.jpg',
                'tags' => ['Radio', 'Memoire', 'Ville'],
            ],
            [
                'id' => 5,
                'title' => 'Ateliers de bronze',
                'category' => 'Savoirs-faire',
                'period' => 'Pratique actuelle',
                'description' => 'Fonte a la cire perdue menee par un collectif de Pointe-Noire.',
                'image' => '/images/folder-1/image15.jpg',
                'tags' => ['Bronze', 'Artisanat'],
            ],
            [
                'id' => 6,
                'title' => 'Cartes des voix pygmees',
                'category' => 'Chants polyphoniques',
                'period' => 'En cours',
                'description' => 'Session hebdomadaire dans la Sangha avec restitution communautaire.',
                'image' => '/images/folder-2/image10.jpg',
                'tags' => ['Polyphonie', 'Terrain'],
            ],
        ];

        $journeys = [
            [
                'id' => 1,
                'title' => 'Route des masques et du cuivre',
                'summary' => 'Itineraire reliant ateliers de sculpture et marches initiatiques entre Kinshasa et Mbandaka.',
                'length' => '4 etapes',
                'stops' => [
                    [
                        'name' => 'Atelier Nzadi',
                        'location' => 'Kinshasa',
                        'highlight' => 'Sculpteurs Kifwebe contemporains',
                        'image' => '/images/folder-3/image1.jpg',
                    ],
                    [
                        'name' => 'Rive de Maluku',
                        'location' => 'Fleuve Congo',
                        'highlight' => 'Collecte de chants d initiation',
                        'image' => '/images/folder-3/image3.jpg',
                    ],
                    [
                        'name' => 'Marches de Mbandaka',
                        'location' => 'Equateur',
                        'highlight' => 'Masques en cuivre repousse',
                        'image' => '/images/folder-3/image4.jpg',
                    ],
                    [
                        'name' => 'Campement Itimbiri',
                        'location' => 'Foret',
                        'highlight' => 'Transmission orale autour du feu',
                        'image' => '/images/folder-3/image5.jpg',
                    ],
                ],
            ],
            [
                'id' => 2,
                'title' => 'Paysages sonores de la Sangha',
                'summary' => 'Cartographie immersive des polyphonies et instruments a arc musical.',
                'length' => '3 haltes',
                'stops' => [
                    [
                        'name' => 'Camp Dzanga',
                        'location' => 'Sangha',
                        'highlight' => 'Capture binaurale des voix pygmees',
                        'image' => '/images/folder-3/image6.jpg',
                    ],
                    [
                        'name' => 'Clairiere Likouala',
                        'location' => 'Likouala',
                        'highlight' => 'Enregistrement d arcs musicaux',
                        'image' => '/images/folder-3/image7.jpg',
                    ],
                    [
                        'name' => 'Studio nomade',
                        'location' => 'Ouesso',
                        'highlight' => 'Restitution collective sur bande magnetique',
                        'image' => '/images/folder-3/image8.jpg',
                    ],
                ],
            ],
        ];

        $gallery = [
            'title' => 'Fragments visuels',
            'description' => 'Une selection d images librement accessibles dans le depot numerique.',
            'items' => [
                ['image' => '/images/folder-1/image12.jpg', 'caption' => 'Tambours royaux', 'location' => 'Kasai', 'era' => '1910'],
                ['image' => '/images/folder-1/image7.jpg', 'caption' => 'Atelier de raphia', 'location' => 'Kikwit', 'era' => '1948'],
                ['image' => '/images/folder-2/image8.jpg', 'caption' => 'Danse Ekonda', 'location' => 'Equateur', 'era' => '1974'],
                ['image' => '/images/folder-2/image5.jpg', 'caption' => 'Carnet de studio', 'location' => 'Brazzaville', 'era' => '1982'],
                ['image' => '/images/folder-3/image9.jpg', 'caption' => 'Polyphonies nocturnes', 'location' => 'Sangha', 'era' => 'Actuel'],
                ['image' => '/images/folder-3/image10.jpg', 'caption' => 'Masque sur textiles', 'location' => 'Kinshasa', 'era' => 'Actuel'],
            ],
        ];

        return Inertia::render('patrimoine', [
            'hero' => $hero,
            'curations' => $curations,
            'journeys' => $journeys,
            'gallery' => $gallery,
        ]);
    }
}
