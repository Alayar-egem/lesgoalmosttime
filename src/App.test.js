import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';
import { FavoritesProvider } from './contexts/FavoritesContext';
import { UsersContext } from './contexts/UsersContext';

test('renders catalog title', () => {
  render(
    <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <UsersContext.Provider
        value={{
          users: [],
          search: '',
          setSearch: () => {},
          loading: false,
          error: '',
        }}
      >
        <FavoritesProvider>
          <App />
        </FavoritesProvider>
      </UsersContext.Provider>
    </MemoryRouter>
  );

  expect(
    screen.getByRole('heading', { name: /каталог пользователей/i, level: 2 })
  ).toBeInTheDocument();
});
