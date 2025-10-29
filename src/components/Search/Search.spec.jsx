import Search from "./Search.jsx"
import { describe, it, expect, vi } from "vitest"
import { cleanup, render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

const strings = {
  placeholder: `Search for a country...`,
}

describe (`Search Component`, () => {
  it (`should render the search input with the correct value`, () => {
    const mockOnSearch = vi.fn();
    render(
      <Search
        search="test"
        onSearch={mockOnSearch}
      />
    );
    const input = screen.getByPlaceholderText(strings.placeholder);
    expect(input.value).toBe(`test`);
    cleanup();
  });

  it (`should call onSearch when the input value changes`, async () => {
    const mockOnSearch = vi.fn();
    render(
      <Search
        search=""
        onSearch={mockOnSearch}
      />
    );
    const input = screen.getByPlaceholderText(strings.placeholder);
    await userEvent.type(input, `Canada`);

    // 'C', 'a', 'n', 'a', 'd', 'a'
    expect(mockOnSearch).toHaveBeenCalledTimes(6);
    expect(mockOnSearch.mock.calls
      .map(call => call.at(0))
      .join(``))
      .toBe(`Canada`);
  });
});