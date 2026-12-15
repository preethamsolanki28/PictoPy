import reducer, { setAlbumImages, setSelectedAlbum } from '../albumsSlice';
import type { Album } from '@/types/Album';
import type { Image } from '@/types/Media';

const first: Album = {
  id: 'first',
  name: 'First album',
  description: '',
  is_locked: false,
  image_count: 1,
  created_at: null,
  updated_at: null,
};
const photo: Image = {
  id: 'photo',
  path: '/photo.jpg',
  thumbnailPath: '/thumbnail.jpg',
  folder_id: 'folder',
  isTagged: false,
};
const loaded = () =>
  reducer(reducer(undefined, setSelectedAlbum(first)), setAlbumImages([photo]));

it('drops the previous album photos when switching albums', () => {
  const next = { ...first, id: 'next', name: 'Next album' };
  const state = reducer(loaded(), setSelectedAlbum(next));
  expect(state.selectedAlbum).toEqual(next);
  expect(state.albumImages).toEqual([]);
});

it('keeps photos when metadata refreshes for the same album', () => {
  const state = reducer(
    loaded(),
    setSelectedAlbum({ ...first, name: 'Renamed' }),
  );
  expect(state.albumImages).toEqual([photo]);
});
