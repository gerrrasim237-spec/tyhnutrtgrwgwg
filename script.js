const listings = [
  {
    title: '2-комн. квартира, Навагинская улица',
    district: 'Центральный',
    beds: 2,
    price: 78000,
    area: 58,
    image:
      'https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=900&q=80',
    description: 'Современный ремонт, 10 минут до Морпорта, закрытый двор.',
    tag: 'Проверено агентом'
  },
  {
    title: 'Студия у моря, Курортный проспект',
    district: 'Центральный',
    beds: 1,
    price: 52000,
    area: 34,
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80',
    description: 'Вид на море, рядом парк Ривьера, можно с животными.',
    tag: 'Новая цена'
  },
  {
    title: '1-комн. апартаменты, Адлер',
    district: 'Адлер',
    beds: 1,
    price: 60000,
    area: 40,
    image:
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80',
    description: 'До пляжа 8 минут пешком, охраняемый комплекс.',
    tag: 'Топ локация'
  },
  {
    title: '3-комн. квартира, Красная Поляна',
    district: 'Красная Поляна',
    beds: 3,
    price: 145000,
    area: 92,
    image:
      'https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=900&q=80',
    description: 'Панорамные окна, камин, рядом подъемники.',
    tag: 'Горный вид'
  },
  {
    title: '2-комн. квартира, Хоста',
    district: 'Хоста',
    beds: 2,
    price: 69000,
    area: 54,
    image:
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80',
    description: 'Тихий район, зеленый двор, школа и садик рядом.',
    tag: 'Без комиссии'
  },
  {
    title: 'Пентхаус, Имеретинская набережная',
    district: 'Адлер',
    beds: 3,
    price: 180000,
    area: 120,
    image:
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=900&q=80',
    description: 'Терраса 40 м², вид на море и олимпийские объекты.',
    tag: 'Премиум'
  },
  {
    title: '1-комн. квартира, Светлана',
    district: 'Центральный',
    beds: 1,
    price: 48000,
    area: 33,
    image:
      'https://images.unsplash.com/photo-1495433324511-bf8e92934d90?auto=format&fit=crop&w=900&q=80',
    description: 'После ремонта, рядом остановка и супермаркет.',
    tag: 'Собственник'
  },
  {
    title: '2-комн. апартаменты, Эсто-Садок',
    district: 'Красная Поляна',
    beds: 2,
    price: 97000,
    area: 64,
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80',
    description: 'Новый дом, подземный паркинг, 15 минут до Розы Хутор.',
    tag: 'Новый дом'
  }
];

const cardsElement = document.getElementById('cards');
const template = document.getElementById('card-template');
const titleElement = document.getElementById('results-title');

function formatPrice(price) {
  return `${new Intl.NumberFormat('ru-RU').format(price)} ₽/мес`;
}

function render(data) {
  cardsElement.innerHTML = '';
  titleElement.textContent = `Найдено ${data.length} вариантов`;

  data.forEach((item) => {
    const node = template.content.cloneNode(true);
    node.querySelector('.card__img').src = item.image;
    node.querySelector('.card__img').alt = item.title;
    node.querySelector('.card__price').textContent = formatPrice(item.price);
    node.querySelector('.card__title').textContent = item.title;
    node.querySelector('.card__meta').textContent = `${item.beds}-комн. · ${item.area} м² · ${item.district}`;
    node.querySelector('.card__desc').textContent = item.description;
    node.querySelector('.tag').textContent = item.tag;
    cardsElement.appendChild(node);
  });
}

document.getElementById('search-form').addEventListener('submit', (event) => {
  event.preventDefault();

  const district = document.getElementById('district').value;
  const maxPrice = Number(document.getElementById('max-price').value);
  const beds = Number(document.getElementById('beds').value);

  const filtered = listings.filter((item) => {
    const districtOk = district === 'all' || item.district === district;
    const priceOk = item.price <= maxPrice;
    const bedsOk = item.beds >= beds;
    return districtOk && priceOk && bedsOk;
  });

  render(filtered);
});

render(listings);
