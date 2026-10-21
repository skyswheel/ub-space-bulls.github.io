// Every rover we've built, newest first. The first one is featured at the top
// of the Rover page; older ones move down to "Past rovers" automatically.
//
// To add a new rover, copy the LYRA entry, paste it at the TOP of the list,
// and change the year, name, photos and specs. Photos go in public/images/photos/.
// `photo` is the big wide picture (21:9, crop it around the rover);
// `fieldPhoto` is optional and shows next to "Problems we're solving".

export type Rover = {
  year: string;
  name: string;
  summary?: string;
  photo: { src: string; alt: string };
  fieldPhoto?: { src: string; alt: string };
  specs: { label: string; value: string; unit?: string }[];
};

export const rovers: Rover[] = [
  {
    year: '2025',
    name: 'LYRA',
    photo: {
      src: 'images/photos/rover-lab-crop.jpg',
      alt: 'LYRA, our 2025 rover, with its robotic arm raised in the lab',
    },
    fieldPhoto: {
      src: 'images/photos/rover-rocks.jpg',
      alt: 'LYRA climbing a pile of rocks at a field test',
    },
    // From the 2026–2027 Sponsorship Package, except battery (corrected Oct 2026).
    specs: [
      { label: 'Mass', value: '~42.5', unit: 'lb' },
      { label: 'Footprint', value: '24 × 26', unit: 'in' },
      { label: 'Payload capacity', value: '~8', unit: 'lb' },
      { label: 'Battery', value: '4S', unit: 'LiPo' },
      { label: 'Runtime', value: '~35', unit: 'min' },
    ],
  },
];
