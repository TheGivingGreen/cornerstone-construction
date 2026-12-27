export type County = { name: string; state: 'MO' | 'IL'; towns: string[] };

const list = (towns: string) => towns.split(', ');

export const counties: County[] = [
  { name: 'St. Louis County', state: 'MO', towns: list("St. Louis, Kirkwood, Chesterfield, Ballwin, Florissant, Webster Groves, Clayton, Creve Coeur, Maryland Heights, Hazelwood, University City, Overland, Bridgeton, Manchester, Ladue, Town and Country, Des Peres, Wildwood, Ellisville, Fenton, Oakville, Mehlville, Affton, Crestwood, Sunset Hills, Brentwood, Richmond Heights, Maplewood, Ferguson") },
  { name: 'St. Charles County', state: 'MO', towns: list("St. Charles, O'Fallon, St. Peters, Wentzville, Lake Saint Louis, Cottleville, Dardenne Prairie, Weldon Spring, St. Paul, Augusta, New Melle, Portage Des Sioux") },
  { name: 'Jefferson County', state: 'MO', towns: list('Arnold, Festus, Imperial, Hillsboro, De Soto, Crystal City, Herculaneum, Pevely, High Ridge, House Springs, Cedar Hill, Barnhart') },
  { name: 'Franklin County', state: 'MO', towns: list('Washington, Union, Pacific, Sullivan, St. Clair, New Haven, Villa Ridge, Gerald') },
  { name: 'Lincoln County', state: 'MO', towns: list('Troy, Moscow Mills, Elsberry, Winfield, Hawk Point, Foley') },
  { name: 'Warren County', state: 'MO', towns: list('Warrenton, Wright City, Marthasville, Truesdale') },
  { name: 'St. Clair County', state: 'IL', towns: list("Belleville, O'Fallon, Fairview Heights, Swansea, Shiloh, Mascoutah, Millstadt, Cahokia Heights") },
  { name: 'Madison County', state: 'IL', towns: list('Edwardsville, Alton, Granite City, Collinsville, Troy, Glen Carbon, Highland, Wood River, Bethalto, Maryville') },
  { name: 'Monroe County', state: 'IL', towns: list('Columbia, Waterloo, Valmeyer') },
];
