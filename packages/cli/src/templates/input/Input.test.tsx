import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';
import { InputLabel } from './InputLabel';
import { InputHelperText } from './InputHelperText';

describe('Input', () => {
  it('should render (basic test)', () => {
    render(<Input placeholder="Test input" />);
    expect(screen.getByPlaceholderText('Test input')).toBeInTheDocument();
  });

  it('should have proper ARIA attributes with InputLabel', () => {
    render(
      <div>
        <InputLabel htmlFor="test-input">Username</InputLabel>
        <Input id="test-input" placeholder="Enter username" />
      </div>
    );

    const input = screen.getByPlaceholderText('Enter username');
    const label = screen.getByText('Username');

    expect(label).toHaveAttribute('for', 'test-input');
    expect(input).toHaveAttribute('id', 'test-input');
  });

  it('should support aria-describedby for InputHelperText', () => {
    render(
      <div>
        <Input
          id="email-input"
          placeholder="Email"
          aria-describedby="email-help"
        />
        <InputHelperText id="email-help">Enter your email address</InputHelperText>
      </div>
    );

    const input = screen.getByPlaceholderText('Email');
    expect(input).toHaveAttribute('aria-describedby', 'email-help');
  });

  it('should announce invalid state to screen readers', () => {
    render(
      <div>
        <InputLabel htmlFor="password-input">Password</InputLabel>
        <Input
          id="password-input"
          type="password"
          isInvalid
          aria-describedby="password-error"
        />
        <InputHelperText id="password-error" isError>
          Password is required
        </InputHelperText>
      </div>
    );

    const input = screen.getByLabelText('Password');
    expect(input).toHaveAttribute('aria-invalid', 'true');

    const errorMessage = screen.getByText('Password is required');
    expect(errorMessage).toHaveAttribute('role', 'alert');
  });

  it('should announce loading state with aria-busy', () => {
    render(
      <Input
        placeholder="Loading..."
        isLoading
        aria-busy="true"
      />
    );

    const input = screen.getByPlaceholderText('Loading...');
    expect(input).toHaveAttribute('aria-busy', 'true');

    const spinner = screen.getByRole('status');
    expect(spinner).toHaveAttribute('aria-label', 'Loading');
  });

  it('should allow password toggle with keyboard', async () => {
    const user = userEvent.setup();

    render(<Input type="password" placeholder="Password" />);

    const toggleButton = screen.getByRole('button', { name: /show password/i });
    toggleButton.focus();
    expect(toggleButton).toHaveFocus();

    await user.keyboard('{Enter}');
    expect(screen.getByRole('button', { name: /hide password/i })).toBeInTheDocument();
  });

  it('InputLabel shows required indicator', () => {
    render(<InputLabel isRequired htmlFor="x">Email</InputLabel>);
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('InputHelperText applies error styling', () => {
    render(<InputHelperText isError id="err">Error message</InputHelperText>);
    const el = screen.getByText('Error message');
    expect(el).toHaveAttribute('role', 'alert');
  });
});
