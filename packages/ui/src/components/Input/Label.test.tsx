import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Label } from './Label';

describe('Label', () => {
  it('should render (placeholder test)', () => {
    render(<Label>Test label</Label>);
    expect(screen.getByText('Test label')).toBeInTheDocument();
  });
});
