import { describe, it, expect } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';
import { Label } from './Label';
import { HelperText } from './HelperText';

describe('Input', () => {
  it('should render (basic test)', () => {
    render(<Input placeholder="Test input" />);
    expect(screen.getByPlaceholderText('Test input')).toBeInTheDocument();
  });

  // ---------------------------------------------------------------------------
  // Accessibility Tests (Phase 9 - US7)
  // ---------------------------------------------------------------------------

  describe('Accessibility', () => {
    it('should have proper ARIA attributes and structure (T110)', () => {
      render(
        <div>
          <Label htmlFor="test-input">Username</Label>
          <Input id="test-input" placeholder="Enter username" />
          <HelperText id="test-help">Enter your username</HelperText>
        </div>
      );
     
      const input = screen.getByPlaceholderText('Enter username');
      const label = screen.getByText('Username');
      
      // Verify label association
      expect(label).toHaveAttribute('for', 'test-input');
      expect(input).toHaveAttribute('id', 'test-input');
    });

    it('should support aria-describedby for helper text (T111)', () => {
      render(
        <div>
          <Input 
            id="email-input" 
            placeholder="Email" 
            aria-describedby="email-help" 
          />
          <HelperText id="email-help">Enter your email address</HelperText>
        </div>
      );
      
      const input = screen.getByPlaceholderText('Email');
      expect(input).toHaveAttribute('aria-describedby', 'email-help');
    });

    it('should support aria-labelledby when Label is present (T112)', () => {
      render(
        <div>
          <Label htmlFor="name-input" id="name-label">Full Name</Label>
          <Input 
            id="name-input" 
            aria-labelledby="name-label"
            placeholder="Full Name" 
          />
        </div>
      );
      
      const input = screen.getByPlaceholderText('Full Name');
      expect(input).toHaveAttribute('aria-labelledby', 'name-label');
    });

    it('should announce invalid state to screen readers (T113)', () => {
      render(
        <div>
          <Label htmlFor="password-input">Password</Label>
          <Input 
            id="password-input" 
            type="password"
            isInvalid
            aria-describedby="password-error"
          />
          <HelperText id="password-error" isError>
            Password is required
          </HelperText>
        </div>
      );
      
      const input = screen.getByLabelText('Password');
      expect(input).toHaveAttribute('aria-invalid', 'true');
      expect(input).toHaveAttribute('aria-describedby', 'password-error');
      
      const errorMessage = screen.getByText('Password is required');
      expect(errorMessage).toHaveAttribute('role', 'alert');
    });

    it('should announce loading state with aria-busy (T114, T118)', () => {
      render(
        <Input 
          placeholder="Loading..." 
          isLoading
          aria-busy="true"
        />
      );
      
      const input = screen.getByPlaceholderText('Loading...');
      expect(input).toHaveAttribute('aria-busy', 'true');
      
      // Loading spinner should have proper ARIA
      const spinner = screen.getByRole('status');
      expect(spinner).toHaveAttribute('aria-label', 'Loading');
    });
  });

  // ---------------------------------------------------------------------------
  // Keyboard Navigation (Phase 9 - US7)
  // ---------------------------------------------------------------------------

  describe('Keyboard Navigation', () => {
    it('should allow Tab navigation (T121)', async () => {
      const user = userEvent.setup();
      
      render(
        <div>
          <Input placeholder="First" />
          <Input placeholder="Second" />
        </div>
      );
      
      const firstInput = screen.getByPlaceholderText('First');
      const secondInput = screen.getByPlaceholderText('Second');
      
      act(() => { firstInput.focus(); });
      expect(firstInput).toHaveFocus();
      
      await user.tab();
      expect(secondInput).toHaveFocus();
    });

    it('should allow password toggle with keyboard (T120)', async () => {
      const user = userEvent.setup();
      
      render(<Input type="password" placeholder="Password" />);
      
      const toggleButton = screen.getByRole('button', { name: /show password/i });
      
      // Focus the toggle button
      act(() => { toggleButton.focus(); });
      expect(toggleButton).toHaveFocus();
      
      // Press Enter to toggle
      await act(async () => { await user.keyboard('{Enter}'); });
      expect(screen.getByRole('button', { name: /hide password/i })).toBeInTheDocument();

      // Press Space to toggle back
      await act(async () => { await user.keyboard(' '); });
      expect(screen.getByRole('button', { name: /show password/i })).toBeInTheDocument();
    });

    it('should not trap focus on password toggle (T120)', async () => {
      const user = userEvent.setup();
      
      render(
        <div>
          <Input type="password" placeholder="Password" />
          <Input placeholder="Next field" />
        </div>
      );
      
      const passwordInput = screen.getByPlaceholderText('Password');
      const nextInput = screen.getByPlaceholderText('Next field');
      
      act(() => { passwordInput.focus(); });
      expect(passwordInput).toHaveFocus();
      
      // Tab should skip the toggle button and go to next input
      await user.tab();
      expect(nextInput).toHaveFocus();
    });
  });

  // ---------------------------------------------------------------------------
  // Touch Target Size (Phase 9 - US7)
  // ---------------------------------------------------------------------------

  describe('Touch Targets', () => {
    it('should have minimum 44x44px touch target for password toggle (T119)', () => {
      const { container } = render(<Input type="password" placeholder="Password" />);
      
      const toggleButton = screen.getByRole('button', { name: /show password/i });
      const styles = window.getComputedStyle(toggleButton);
      
      // Button should have minimum touch target (check minWidth/minHeight since jsdom doesn't compute layout)
      const minSize = 44;
      const minWidth = parseInt(styles.minWidth);
      const minHeight = parseInt(styles.minHeight);
      
      expect(minWidth).toBeGreaterThanOrEqual(minSize);
      expect(minHeight).toBeGreaterThanOrEqual(minSize);
    });
  });

  // ---------------------------------------------------------------------------
  // Complete Composition Test (Phase 9 - US7)
  // ---------------------------------------------------------------------------

  describe('Complete Form Field Composition', () => {
    it('should work with Label + Input + HelperText with proper ARIA', () => {
      render(
        <div>
          <Label htmlFor="complete-test" id="complete-label" isRequired>
            Email Address
          </Label>
          <Input
            id="complete-test"
            type="email"
            placeholder="you@example.com"
            aria-labelledby="complete-label"
            aria-describedby="complete-help"
            required
          />
          <HelperText id="complete-help">
            We'll never share your email
          </HelperText>
        </div>
      );

      const input = screen.getByPlaceholderText('you@example.com');
      expect(input).toHaveAttribute('aria-labelledby', 'complete-label');
      expect(input).toHaveAttribute('aria-describedby', 'complete-help');
      expect(input).toHaveAttribute('required');

      const label = screen.getByText('Email Address');
      expect(label).toHaveAttribute('for', 'complete-test');
      expect(label).toHaveAttribute('id', 'complete-label');
    });

    it('should handle error state with proper ARIA associations', () => {
      render(
        <div>
          <Label htmlFor="error-test" id="error-label">
            Password
          </Label>
          <Input
            id="error-test"
            type="password"
            isInvalid
            aria-labelledby="error-label"
            aria-describedby="error-help"
          />
          <HelperText id="error-help" isError>
            Password must be at least 8 characters
          </HelperText>
        </div>
      );

      const input = screen.getByLabelText('Password');
      expect(input).toHaveAttribute('aria-invalid', 'true');
      expect(input).toHaveAttribute('aria-describedby', 'error-help');

      const errorMessage = screen.getByText('Password must be at least 8 characters');
      expect(errorMessage).toHaveAttribute('role', 'alert');
    });
  });
});
