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
    "image": "spaces/csu-campus/csu-campus.jpg",
    "thumb": "spaces/csu-campus/thumb.jpg",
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
    "image": "spaces/environmental-learning-center/environmental-learning-center.jpg",
    "thumb": "spaces/environmental-learning-center/thumb.jpg",
    "location": [
      40.559,
      -105.0141
    ]
  },
  {
    "id": "red-fox-meadows",
    "title": "Red Fox Meadows Natural Area",
    "subtitle": "Fort Collins, Colorado",
    "kml": "spaces/red-fox-meadows/boundary.kml",
    "bbox": [
      [
        40.567349,
        -105.104146
      ],
      [
        40.563438,
        -105.11498
      ]
    ],
    "description": "",
    "location": [
      40.5654,
      -105.1096
    ]
  },
  {
    "id": "fischer",
    "title": "Fischer Natural Area",
    "subtitle": "Fort Collins, Colorado",
    "kml": "spaces/fischer/boundary.kml",
    "bbox": [
      [
        40.563595,
        -105.098902
      ],
      [
        40.560036,
        -105.103115
      ]
    ],
    "description": "",
    "location": [
      40.5618,
      -105.101
    ]
  },
  {
    "id": "ross",
    "title": "Ross Natural Area",
    "subtitle": "Fort Collins, Colorado",
    "kml": "spaces/ross/boundary.kml",
    "bbox": [
      [
        40.557406,
        -105.100951
      ],
      [
        40.552892,
        -105.1076
      ]
    ],
    "description": "",
    "location": [
      40.5551,
      -105.1043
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
    "kml": "spaces/mcmurry/boundary.kml",
    "bbox": [
      [
        40.603606,
        -105.085273
      ],
      [
        40.599983,
        -105.095532
      ]
    ],
    "description": "",
    "location": [
      40.6018,
      -105.0904
    ]
  },
  {
    "id": "kingfisher-point",
    "title": "Kingfisher Point Natural Area",
    "subtitle": "Fort Collins, Colorado",
    "kml": "spaces/kingfisher-point/boundary.kml",
    "bbox": [
      [
        40.580496,
        -105.034656
      ],
      [
        40.570304,
        -105.053385
      ]
    ],
    "description": "",
    "location": [
      40.5754,
      -105.044
    ]
  },
  {
    "id": "riverbend-ponds",
    "title": "Riverbend Ponds Natural Area",
    "subtitle": "Fort Collins, Colorado",
    "kml": "spaces/riverbend-ponds/boundary.kml",
    "bbox": [
      [
        40.578121,
        -105.020139
      ],
      [
        40.567056,
        -105.035012
      ]
    ],
    "description": "",
    "image": "spaces/riverbend-ponds/riverbend-ponds.jpg",
    "thumb": "spaces/riverbend-ponds/thumb.jpg",
    "location": [
      40.5726,
      -105.0276
    ]
  },
  {
    "id": "pineridge",
    "title": "Pineridge Natural Area",
    "subtitle": "Fort Collins, Colorado",
    "kml": "spaces/pineridge/boundary.kml",
    "bbox": [
      [
        40.556832,
        -105.12613
      ],
      [
        40.530665,
        -105.146461
      ]
    ],
    "description": "",
    "image": "spaces/pineridge/pineridge.jpg",
    "thumb": "spaces/pineridge/thumb.jpg",
    "location": [
      40.5437,
      -105.1363
    ]
  },
  {
    "id": "maxwell",
    "title": "Maxwell Natural Area",
    "subtitle": "Fort Collins, Colorado",
    "kml": "spaces/maxwell/boundary.kml",
    "bbox": [
      [
        40.579806,
        -105.143424
      ],
      [
        40.557529,
        -105.157969
      ]
    ],
    "description": "",
    "location": [
      40.5687,
      -105.1507
    ]
  },
  {"id": "csu-lagoon", "title": "The Lagoon", "subtitle": "CSU Main Campus", "parent": "csu-campus", "bbox": [[40.5766, -105.0873], [40.5742, -105.0852]], "description": "", "image": "spaces/csu-lagoon/csu-lagoon.jpg", "thumb": "spaces/csu-lagoon/thumb.jpg", "location": [40.5754, -105.0862]},
  {"id": "csu-central", "title": "Central Campus Grounds", "subtitle": "CSU Main Campus", "parent": "csu-campus", "bbox": [[40.5752, -105.0842], [40.5725, -105.0805]], "description": "", "location": [40.5738, -105.0824]},
  {"id": "csu-arboretum", "title": "CSU Arboretum", "subtitle": "CSU Main Campus", "parent": "csu-campus", "bbox": [[40.5712, -105.0935], [40.5685, -105.0905]], "description": "", "location": [40.5698, -105.0919]},
  {"id": "csu-academic-village", "title": "Academic Village", "subtitle": "CSU Main Campus", "parent": "csu-campus", "bbox": [[40.5728, -105.0918], [40.5713, -105.0893]], "description": "", "location": [40.572, -105.0906]},
  {"id": "csu-plant-growth", "title": "Plant Growth Facility", "subtitle": "CSU Main Campus", "parent": "csu-campus", "bbox": [[40.5723, -105.082], [40.571, -105.08]], "description": "", "location": [40.5717, -105.0811]},
  {"id": "csu-biology", "title": "Biology Area", "subtitle": "CSU Main Campus", "parent": "csu-campus", "bbox": [[40.5709, -105.0848], [40.5695, -105.08]], "description": "", "location": [40.5703, -105.0822]}
];
