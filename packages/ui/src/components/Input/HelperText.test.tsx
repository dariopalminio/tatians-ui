import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { HelperText } from './HelperText';

describe('HelperText', () => {
  it('should render (placeholder test)', () => {
    render(<HelperText>Test helper text</HelperText>);
    expect(screen.getByText('Test helper text')).toBeInTheDocument();
  });
});
