import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SignupForm from './SignupForm';

function setup() {
    const onSubmit = jest.fn();
    render(<SignupForm onSubmit={onSubmit} />);
    const email = screen.getByLabelText(/email/i);
    const username = screen.getByLabelText(/username/i);
    const password = screen.getByLabelText(/password/i);
    const confirm = screen.getByLabelText(/confirm password/i);
    const terms = screen.getByRole('checkbox', { name: /accept terms/i });
    const submit = screen.getByRole('button', { name: /submit/i });
    return { email, username, password, confirm, terms, submit, onSubmit };
}

test('renders all fields and submit button disabled initially', () => {
    const { email, username, password, confirm, terms, submit } = setup();
    expect(email).toBeInTheDocument();
    expect(username).toBeInTheDocument();
    expect(password).toBeInTheDocument();
    expect(confirm).toBeInTheDocument();
    expect(terms).toBeInTheDocument();
    expect(submit).toBeDisabled();
});

test('shows required errors on submit when all fields empty', async () => {
    const { submit } = setup();
    await userEvent.click(submit);
    expect(await screen.findByText(/email is required/i)).toBeInTheDocument();
    expect(screen.getByText(/username is required/i)).toBeInTheDocument();
    expect(screen.getByText(/password is required/i)).toBeInTheDocument();
    expect(screen.getByText(/confirm password is required/i)).toBeInTheDocument();
    expect(screen.getByText(/you must accept the terms/i)).toBeInTheDocument();
});

test('validates email format and trims whitespace', async () => {
    const { email } = setup();
    await userEvent.type(email, 'invalid-email');
    await userEvent.tab(); // blur 
    expect(await screen.findByText(/invalid email address/i)).toBeInTheDocument();

    // Correct with surrounding spaces; should pass after trim 
    await userEvent.clear(email);
    await userEvent.type(email, '  user@example.com  ');
    await userEvent.tab();
    expect(screen.queryByText(/invalid email address/i)).not.toBeInTheDocument();
});

test('validates password rules: min length, uppercase, number', async () => {
    const { password } = setup();

    // Too short 
    await userEvent.type(password, 'Ab1');
    await userEvent.tab();
    expect(await screen.findByText(/password must be at least 8 characters/i)).toBeInTheDocument();

    // Long enough but missing number 
    await userEvent.clear(password);
    await userEvent.type(password, 'PasswordX');
    await userEvent.tab();
    expect(await screen.findByText(/password must include at least one number/i)).toBeInTheDocument();

    // Has number but missing uppercase 
    await userEvent.clear(password);
    await userEvent.type(password, 'password1');
    await userEvent.tab();
    expect(await screen.findByText(/password must include at least one uppercase letter/i)).toBeInTheDocument();

    // Fully valid 
    await userEvent.clear(password);
    await userEvent.type(password, 'Password1');
    await userEvent.tab();
    expect(screen.queryByText(/at least 8/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/uppercase/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/number/i)).not.toBeInTheDocument();
});

test('validates confirm password matches password', async () => {
    const { password, confirm } = setup();
    await userEvent.type(password, 'Password1');
    await userEvent.type(confirm, 'Mismatch1');
    await userEvent.tab();
    expect(await screen.findByText(/passwords do not match/i)).toBeInTheDocument();

    await userEvent.clear(confirm);
    await userEvent.type(confirm, 'Password1');
    await userEvent.tab();
    expect(screen.queryByText(/passwords do not match/i)).not.toBeInTheDocument();
});

test('requires accepting terms before enabling submit', async () => {
    const { email, username, password, confirm, terms, submit } = setup();

    await userEvent.type(email, 'user@example.com');
    await userEvent.type(username, 'student01');
    await userEvent.type(password, 'Password1');
    await userEvent.type(confirm, 'Password1');

    // Not accepted yet 
    expect(submit).toBeDisabled();

    await userEvent.click(terms);
    expect(submit).not.toBeDisabled();
});

test('clears error messages once the corresponding field becomes valid', async () => {
    const { email, password } = setup();

    // Trigger errors 
    await userEvent.type(email, 'bad');
    await userEvent.tab();
    expect(await screen.findByText(/invalid email address/i)).toBeInTheDocument();

    await userEvent.type(password, 'pass');
    await userEvent.tab();
    expect(await screen.findByText(/at least 8/i)).toBeInTheDocument();

    // Fix values 
    await userEvent.clear(email);
    await userEvent.type(email, 'ok@example.com');
    await userEvent.tab();
    expect(screen.queryByText(/invalid email address/i)).not.toBeInTheDocument();

    await userEvent.clear(password);
    await userEvent.type(password, 'Password1');
    await userEvent.tab();
    expect(screen.queryByText(/at least 8/i)).not.toBeInTheDocument();
});

test('submits valid form and calls onSubmit with form data', async () => {
    const { email, username, password, confirm, terms, submit, onSubmit } = setup();

    await userEvent.type(email, 'user@example.com');
    await userEvent.type(username, 'student01');
    await userEvent.type(password, 'Password1');
    await userEvent.type(confirm, 'Password1');
    await userEvent.click(terms);

    expect(submit).not.toBeDisabled();
    await userEvent.click(submit);

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith({
        email: 'user@example.com',
        username: 'student01',
        password: 'Password1',
    });
}); 