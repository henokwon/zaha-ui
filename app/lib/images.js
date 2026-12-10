// Illustrative stock photography. These photographs do not depict listed properties.
const image = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`;
const collection = [
  ['1571460', 'Living spaces'], ['1643383', 'Bedrooms'],
  ['1080721', 'Dining & kitchen'], ['1457842', 'Bathrooms'],
  ['1396122', 'Pool'], ['323780', 'Other spaces'],
  ['276724', 'Living spaces'], ['271624', 'Bedrooms'],
  ['1643384', 'Dining & kitchen'], ['2079249', 'Other spaces'],
];
export const photos = collection.map(([id, category], index) => ({ id: index + 1, src: image(id), categories: [category], description: category }));
export const photo = id => photos[(id - 1) % photos.length]?.src || photos[0].src;
export const cover = image('323780');
