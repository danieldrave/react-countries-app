import Country from './Country.jsx'

import { describe, it, vi, beforeEach, afterEach } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes } from 'react-router'

const mockCountryData = {
  country: `Testland`,
  code: `TST`,
  populationCounts: [
    { year: 2020, value: 5000000 },
    { year: 2010, value: 4000000 },
    { year: 2000, value: 3000000 },
  ],
};

window.fetch = vi.fn(() =>
  Promise.resolve({
    json: () => Promise.resolve({ data: mockCountryData }),
  })
);

const mockFlags = [
  {
    iso3: `TST`,
    unicodeFlag: `🏳️`
  },
];

describe (`Country Component`, () => {
  let store;

  beforeEach(() => {
    store = {
      getState: () => ({ flags: mockFlags }),
      subscribe: () => { },
      dispatch: () => { },
    };
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  it (`should fetch and display country data`, async () => {
    render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[`/country/Testland`]}>
          <Routes>
            <Route
              path={`/country/:id`}
              element={<Country />}
            />
          </Routes>
        </MemoryRouter>
      </Provider>
    );

    screen.getByText(`Loading...`);

    await waitFor(() => {
      screen.getByText(`Testland 🏳️`);
    });

    screen.getByText(`2020`);
    screen.getByText(`5,000,000`);
    screen.getByText(`2010`);
    screen.getByText(`4,000,000`);
    screen.getByText(`2000`);
    screen.getByText(`3,000,000`);
  });
});