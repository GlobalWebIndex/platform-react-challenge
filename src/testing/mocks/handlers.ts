import { http, HttpResponse } from 'msw';
import { Breed, CatImage, Favorite } from '../../types/api';

const mockCats: CatImage[] = Array.from({ length: 10 }, (_, i) => ({
  id: `cat-${i}`,
  url: `https://example.com/cat${i}.jpg`,
  width: 500,
  height: 500,
  breeds:
    i % 3 === 0
      ? [
          {
            id: i,
            name: `Breed ${i}`,
            weight: { imperial: '7-10', metric: '3-5' },
            cfa_url: '',
            vetstreet_url: '',
            vcahospitals_url: '',
            temperament: 'Friendly',
            origin: 'Country',
            description: `Description ${i}`,
            life_span: '12-15 years',
            indoor: 1,
            reference_image_id: `ref-${i}`,
          },
        ]
      : undefined,
}));

const mockBreeds: Breed[] = Array.from({ length: 5 }, (_, i) => ({
  id: i,
  name: `Breed ${i}`,
  weight: { imperial: '7-10', metric: '3-5' },
  cfa_url: '',
  vetstreet_url: '',
  vcahospitals_url: '',
  temperament: 'Friendly',
  origin: 'Country',
  description: `Description ${i}`,
  life_span: '12-15 years',
  indoor: 1,
  reference_image_id: `ref-${i}`,
}));

const mockFavorites: Favorite[] = [
  {
    id: 1,
    user_id: 'user1',
    image_id: 'cat-1',
    sub_id: 'sub1',
    created_at: '2023-01-01',
    image: { id: 'cat-1', url: 'https://example.com/cat1.jpg' },
  },
  {
    id: 2,
    user_id: 'user1',
    image_id: 'cat-2',
    sub_id: 'sub1',
    created_at: '2023-01-02',
    image: { id: 'cat-2', url: 'https://example.com/cat2.jpg' },
  },
];

export const handlers = [
  http.get('https://api.thecatapi.com/v1/images/search', ({ request }) => {
    const url = new URL(request.url);
    const limit = url.searchParams.get('limit') || '10';
    const page = url.searchParams.get('page') || '0';

    const start = parseInt(page) * parseInt(limit);
    const end = start + parseInt(limit);

    return HttpResponse.json(mockCats.slice(start, end), {
      headers: { 'pagination-count': '100' },
    });
  }),

  http.get('https://api.thecatapi.com/v1/images/:id', ({ params }) => {
    const { id } = params;
    const cat = mockCats.find((c) => c.id === id);
    return cat
      ? HttpResponse.json(cat)
      : new HttpResponse(null, { status: 404 });
  }),

  http.get('https://api.thecatapi.com/v1/breeds', () => {
    return HttpResponse.json(mockBreeds);
  }),

  http.get('https://api.thecatapi.com/v1/images/search', ({ request }) => {
    const url = new URL(request.url);
    const breedId = url.searchParams.get('breed_ids');
    if (!breedId) return HttpResponse.json([]);

    const breedNum = parseInt(breedId);
    return HttpResponse.json(
      mockCats.filter((c) => c.breeds?.some((b) => b.id === breedNum)),
    );
  }),

  http.get('https://api.thecatapi.com/v1/favourites', () => {
    return HttpResponse.json(mockFavorites);
  }),

  http.post('https://api.thecatapi.com/v1/favourites', async ({ request }) => {
    const data = (await request.json()) as { image_id: string };
    const newFavorite: Favorite = {
      id: mockFavorites.length + 1,
      user_id: 'user1',
      image_id: data.image_id,
      sub_id: 'sub1',
      created_at: new Date().toISOString(),
      image: {
        id: data.image_id,
        url: `https://example.com/${data.image_id}.jpg`,
      },
    };
    mockFavorites.push(newFavorite);
    return HttpResponse.json(newFavorite);
  }),

  http.delete('https://api.thecatapi.com/v1/favourites/:id', ({ params }) => {
    const { id } = params;
    const index = mockFavorites.findIndex(
      (f) => f.id === parseInt(id as string),
    );
    if (index !== -1) mockFavorites.splice(index, 1);
    return new HttpResponse(null, { status: 200 });
  }),
];
