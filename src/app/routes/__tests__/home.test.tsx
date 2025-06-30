import {
  renderApp,
  screen,
  waitFor,
  fireEvent,
  within,
} from '../../../testing/test-utils';
import userEvent from '@testing-library/user-event';

describe('HomeRoute', () => {
  test('renders initial cat images', async () => {
    renderApp({ initialRoute: '/' });

    // Wait for images to load
    const images = await screen.findAllByRole('img');
    expect(images).toHaveLength(10);
  });

  test('loads more images on button click', async () => {
    renderApp({ initialRoute: '/' });

    const loadMoreButton = await screen.findByRole('button', {
      name: /load more/i,
    });
    fireEvent.click(loadMoreButton);

    await waitFor(() => {
      const images = screen.getAllByRole('img');
      expect(images).toHaveLength(10);
    });
  });

  test('opens modal when image clicked', async () => {
    renderApp({ initialRoute: '/' });

    const firstImage = (await screen.findAllByRole('img'))[0];
    await userEvent.click(firstImage);

    // Check modal opened
    const modal = await screen.findByRole('dialog');
    expect(modal).toBeInTheDocument();

    // Check modal content
    expect(within(modal).getByText('Cat Details')).toBeInTheDocument();
  });

  test('toggles favorite status', async () => {
    renderApp({ initialRoute: '/' });

    // Open modal
    const firstImage = (await screen.findAllByRole('img'))[0];
    await userEvent.click(firstImage);

    // Find favorite button
    const favButton = await screen.findByRole('button', {
      name: /add to favorites/i,
    });
    expect(favButton).toBeInTheDocument();

    // Click to add favorite
    await userEvent.click(favButton);
    await waitFor(() => {
      expect(
        screen.getByRole('button', { name: /remove favorite/i }),
      ).toBeInTheDocument();
    });
  });
});
