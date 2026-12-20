import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App', () => {
  it('rendert die Hauptüberschrift und die Logos korrekt', () => {
    render(<App />);

    // Prüft, ob die Überschrift "Get started" sichtbar ist
    expect(screen.getByRole('heading', { name: /get started/i })).toBeInTheDocument();

    // Prüft die Bilder über ihren Alt-Text
    expect(screen.getByAltText('React logo')).toBeInTheDocument();
    expect(screen.getByAltText('Vite logo')).toBeInTheDocument();
  });

  it('erhöht den Counter bei jedem Klick auf den Button', async () => {
    const user = userEvent.setup();
    render(<App />);

    // Initialen Zustand prüfen
    const counterButton = screen.getByRole('button', { name: /count is 0/i });
    expect(counterButton).toBeInTheDocument();

    // Erster Klick
    await user.click(counterButton);
    expect(counterButton).toHaveTextContent('Count is 1');

    // Zweiter Klick
    await user.click(counterButton);
    expect(counterButton).toHaveTextContent('Count is 2');
  });

  it('enthält die korrekten Dokumentations- und Community-Links', () => {
    render(<App />);

    // Dokumentations-Links prüfen
    expect(screen.getByRole('link', { name: /explore vite/i })).toHaveAttribute(
      'href',
      'https://vite.dev/'
    );
    expect(screen.getByRole('link', { name: /learn more/i })).toHaveAttribute(
      'href',
      'https://react.dev/'
    );

    // Community-Links prüfen
    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute(
      'href',
      'https://github.com/vitejs/vite'
    );
    expect(screen.getByRole('link', { name: /discord/i })).toHaveAttribute(
      'href',
      'https://chat.vite.dev/'
    );
    expect(screen.getByRole('link', { name: /x\.com/i })).toHaveAttribute(
      'href',
      'https://x.com/vite_js'
    );
    expect(screen.getByRole('link', { name: /bluesky/i })).toHaveAttribute(
      'href',
      'https://bsky.app/profile/vite.dev'
    );
  });
});