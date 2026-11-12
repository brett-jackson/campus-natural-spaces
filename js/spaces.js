// Every natural space on the site. `id` is its folder under spaces/ (image, trends_cache.js)
// and its page URL: space.html?id=<id>. `place_id` is the iNaturalist place;
// `location` is its [lat, lng], where its marker sits on the landing page map.
// Instead of `place_id`, a space can give `bbox`: two opposite corners, [[lat, lng], [lat, lng]],
// and either kind can list `exclude`: boxes in the same format whose observations are ignored.
// Optional: `image` (a photo of the place) and `thumb` (a 96px-wide copy for the map's dots).
// The boxes here are each area's bounding box from OpenStreetMap.
// A space with `parent` is an area inside that space: the landing map shows it only when the
// parent's areas are opened, and it is compared only with the parent's other areas.
window.SPACES = [
  {
    "id": "csu-campus",
    "title": "CSU Main Campus",
    "subtitle": "Fort Collins, Colorado",
    "place_id": 195191,
    "description": "",
    "location": [
      40.5745,
      -105.0845
    ]
  },
  {
    "id": "environmental-learning-center",
    "title": "CSU Environmental Learning Center",
    "subtitle": "Fort Collins, Colorado",
    "bbox": [
      [
        40.5667181,
        -105.0076473
      ],
      [
        40.5512134,
        -105.020593
      ]
    ],
    "description": "",
    "location": [
      40.559,
      -105.0141
    ]
  },
  {
    "id": "red-fox-meadows",
    "title": "Red Fox Meadows Natural Area",
    "subtitle": "Fort Collins, Colorado",
    "bbox": [
      [
        40.5673537,
        -105.1040272
      ],
      [
        40.5632849,
        -105.1149852
      ]
    ],
    "description": "",
    "location": [
      40.5653,
      -105.1095
    ]
  },
  {
    "id": "fischer",
    "title": "Fischer Natural Area",
    "subtitle": "Fort Collins, Colorado",
    "bbox": [
      [
        40.5636065,
        -105.099141
      ],
      [
        40.5598176,
        -105.1030109
      ]
    ],
    "description": "",
    "location": [
      40.5617,
      -105.1011
    ]
  },
  {
    "id": "ross",
    "title": "Ross Natural Area",
    "subtitle": "Fort Collins, Colorado",
    "bbox": [
      [
        40.5569762,
        -105.1002049
      ],
      [
        40.5529297,
        -105.1077612
      ]
    ],
    "description": "",
    "location": [
      40.555,
      -105.104
    ]
  },
  {
    "id": "city-park",
    "title": "City Park",
    "subtitle": "Fort Collins, Colorado",
    "bbox": [
      [
        40.5870355,
        -105.0992525
      ],
      [
        40.581306,
        -105.1079411
      ]
    ],
    "description": "",
    "location": [
      40.5842,
      -105.1036
    ]
  },
  {
    "id": "lee-martinez",
    "title": "Lee Martinez Park",
    "subtitle": "Fort Collins, Colorado",
    "bbox": [
      [
        40.6003489,
        -105.0774498
      ],
      [
        40.592658,
        -105.086234
      ]
    ],
    "description": "",
    "location": [
      40.5965,
      -105.0818
    ]
  },
  {
    "id": "mcmurry",
    "title": "McMurry Natural Area",
    "subtitle": "Fort Collins, Colorado",
    "bbox": [
      [
        40.6035968,
        -105.0851427
      ],
      [
        40.600186,
        -105.0955354
      ]
    ],
    "description": "",
    "location": [
      40.6019,
      -105.0903
    ]
  },
  {
    "id": "kingfisher-point",
    "title": "Kingfisher Point Natural Area",
    "subtitle": "Fort Collins, Colorado",
    "bbox": [
      [
        40.5802096,
        -105.0347405
      ],
      [
        40.5702967,
        -105.0533835
      ]
    ],
    "description": "",
    "location": [
      40.5753,
      -105.0441
    ]
  },
  {
    "id": "riverbend-ponds",
    "title": "Riverbend Ponds Natural Area",
    "subtitle": "Fort Collins, Colorado",
    "bbox": [
      [
        40.5781,
        -105.0201
      ],
      [
        40.5671,
        -105.0351
      ]
    ],
    "description": "",
    "location": [
      40.5726,
      -105.0276
    ]
  },
  {
    "id": "pineridge",
    "title": "Pineridge Natural Area",
    "subtitle": "Fort Collins, Colorado",
    "bbox": [
      [
        40.5568359,
        -105.1263246
      ],
      [
        40.530609,
        -105.146332
      ]
    ],
    "description": "",
    "location": [
      40.5437,
      -105.1363
    ]
  },
  {
    "id": "maxwell",
    "title": "Maxwell Natural Area",
    "subtitle": "Fort Collins, Colorado",
    "bbox": [
      [
        40.5741361,
        -105.143427
      ],
      [
        40.557528,
        -105.153345
      ]
    ],
    "description": "",
    "location": [
      40.5658,
      -105.1484
    ]
  },
  {"id": "csu-lagoon", "title": "The Lagoon", "subtitle": "CSU Main Campus", "parent": "csu-campus", "bbox": [[40.5766, -105.0873], [40.5742, -105.0852]], "description": "", "location": [40.5754, -105.0862]},
  {"id": "csu-central", "title": "Central Campus Grounds", "subtitle": "CSU Main Campus", "parent": "csu-campus", "bbox": [[40.5752, -105.0842], [40.5725, -105.0805]], "description": "", "location": [40.5738, -105.0824]},
  {"id": "csu-arboretum", "title": "CSU Arboretum", "subtitle": "CSU Main Campus", "parent": "csu-campus", "bbox": [[40.5712, -105.0935], [40.5685, -105.0905]], "description": "", "location": [40.5698, -105.0919]},
  {"id": "csu-academic-village", "title": "Academic Village", "subtitle": "CSU Main Campus", "parent": "csu-campus", "bbox": [[40.5728, -105.0918], [40.5713, -105.0893]], "description": "", "location": [40.572, -105.0906]},
  {"id": "csu-plant-growth", "title": "Plant Growth Facility", "subtitle": "CSU Main Campus", "parent": "csu-campus", "bbox": [[40.5723, -105.082], [40.571, -105.08]], "description": "", "location": [40.5717, -105.0811]},
  {"id": "csu-biology", "title": "Biology Area", "subtitle": "CSU Main Campus", "parent": "csu-campus", "bbox": [[40.5709, -105.0848], [40.5695, -105.08]], "description": "", "location": [40.5703, -105.0822]}
];
