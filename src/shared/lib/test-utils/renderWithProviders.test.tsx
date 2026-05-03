import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { defaultLocale, locales } from '@shared/config';
import { renderWithProviders, useTranslation } from '@shared/lib';

const TestComponent = () => {
  const { t } = useTranslation();
  return <button type="button">{t('homePage.downloadButton')}</button>;
};

describe('renderWithProviders', () => {
  it('renders translations when wrapped with providers', () => {
    const expected = locales[defaultLocale].homePage.downloadButton;

    renderWithProviders(<TestComponent />);

    expect(screen.getByRole('button', { name: expected })).toBeInTheDocument();
  });
});
