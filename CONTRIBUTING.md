# Contributing to AI Assistant Card

Thank you for your interest in contributing to the AI Assistant Card component! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Reporting Issues

Before creating an issue, please:

1. **Search existing issues** to avoid duplicates
2. **Use the issue template** if available
3. **Provide detailed information** including:
   - Steps to reproduce the issue
   - Expected vs actual behavior
   - Screenshots or videos if applicable
   - Environment details (OS, browser, Node.js version)

### Suggesting Features

We welcome feature suggestions! Please:

1. **Check existing feature requests** first
2. **Describe the use case** and why it's valuable
3. **Provide mockups or examples** if possible
4. **Consider the scope** - keep it focused and relevant

## 🛠️ Development Setup

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm
- Git

### Getting Started

1. **Fork the repository**
   ```bash
   git clone https://github.com/your-username/ai-assistant-card.git
   cd ai-assistant-card
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Start development server**
   ```bash
   pnpm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Development Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Follow the coding standards below
   - Write tests if applicable
   - Update documentation as needed

3. **Test your changes**
   ```bash
   pnpm run build
   pnpm run lint
   ```

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

5. **Push and create PR**
   ```bash
   git push origin feature/your-feature-name
   ```

## 📝 Coding Standards

### TypeScript

- Use TypeScript for all new code
- Define proper interfaces and types
- Avoid `any` type when possible
- Use meaningful variable and function names

```tsx
// Good
interface MessageProps {
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

// Avoid
const data: any = {};
```

### React Components

- Use functional components with hooks
- Follow the single responsibility principle
- Use proper prop types and default values
- Implement proper error boundaries

```tsx
// Good
interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary',
  disabled = false 
}) => {
  return (
    <button 
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant}`}
    >
      {children}
    </button>
  );
};
```

### Styling Guidelines

- Use Tailwind CSS utility classes
- Follow the existing design system
- Ensure responsive design (mobile-first)
- Maintain accessibility standards

```tsx
// Good - Responsive and accessible
<button className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 sm:px-6 sm:py-3 sm:text-base">
  Send Message
</button>

// Avoid - Not responsive or accessible
<button className="px-4 py-2 bg-blue-500 text-white rounded">
  Send
</button>
```

### File Organization

```
src/
├── components/
│   ├── ui/              # Reusable UI components
│   └── features/        # Feature-specific components
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
├── types/               # TypeScript type definitions
└── styles/              # Global styles
```

### Naming Conventions

- **Components**: PascalCase (`MessageBubble.tsx`)
- **Files**: kebab-case (`message-utils.ts`)
- **Variables**: camelCase (`messageCount`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_MESSAGE_LENGTH`)
- **CSS Classes**: Follow Tailwind conventions

## 🧪 Testing

### Running Tests

```bash
# Run all tests
pnpm run test

# Run tests in watch mode
pnpm run test:watch

# Run tests with coverage
pnpm run test:coverage
```

### Writing Tests

- Write unit tests for utility functions
- Write integration tests for components
- Use meaningful test descriptions
- Mock external dependencies

```tsx
// Example component test
import { render, screen, fireEvent } from '@testing-library/react';
import { MessageBubble } from './MessageBubble';

describe('MessageBubble', () => {
  it('renders user message correctly', () => {
    render(
      <MessageBubble 
        content="Hello world" 
        sender="user" 
        timestamp={new Date()} 
      />
    );
    
    expect(screen.getByText('Hello world')).toBeInTheDocument();
    expect(screen.getByRole('article')).toHaveClass('user-message');
  });
});
```

## 📚 Documentation

### Code Documentation

- Use JSDoc comments for functions and components
- Document complex logic and algorithms
- Include usage examples

```tsx
/**
 * Formats a timestamp for display in the chat interface
 * @param timestamp - The date to format
 * @param locale - The locale for formatting (default: 'en-US')
 * @returns Formatted time string (e.g., "2:30 PM")
 * 
 * @example
 * formatMessageTime(new Date(), 'en-US') // "2:30 PM"
 */
export function formatMessageTime(timestamp: Date, locale = 'en-US'): string {
  return timestamp.toLocaleTimeString(locale, {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
}
```

### README Updates

- Update README.md for new features
- Include usage examples
- Update installation instructions if needed

## 🎨 Design Guidelines

### UI/UX Principles

- **Consistency**: Follow established patterns
- **Accessibility**: WCAG 2.1 AA compliance
- **Performance**: Optimize for speed and efficiency
- **Responsiveness**: Mobile-first design approach

### Color Palette

Use the established design tokens:

```css
/* Primary Colors */
--primary: hsl(222.2 47.4% 11.2%);
--primary-foreground: hsl(210 40% 98%);

/* Secondary Colors */
--secondary: hsl(210 40% 96%);
--secondary-foreground: hsl(222.2 47.4% 11.2%);

/* Accent Colors */
--muted: hsl(210 40% 96%);
--muted-foreground: hsl(215.4 16.3% 46.9%);
```

## 🚀 Pull Request Process

### Before Submitting

- [ ] Code follows the style guidelines
- [ ] Tests pass locally
- [ ] Documentation is updated
- [ ] Changes are tested on multiple screen sizes
- [ ] Accessibility is maintained

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Manual testing completed
- [ ] Accessibility tested

## Screenshots
Include screenshots for UI changes

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
```

### Review Process

1. **Automated checks** must pass
2. **Code review** by maintainers
3. **Testing** on different environments
4. **Approval** and merge

## 🏷️ Commit Message Format

Use conventional commits:

```
type(scope): description

[optional body]

[optional footer]
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes
- `refactor`: Code refactoring
- `test`: Test changes
- `chore`: Build/tooling changes

### Examples

```bash
feat(chat): add message search functionality
fix(ui): resolve border display issue on focus
docs(readme): update installation instructions
style(components): improve button hover states
```

## 🆘 Getting Help

- **Discord**: Join our community server
- **GitHub Discussions**: For questions and ideas
- **Issues**: For bug reports and feature requests
- **Email**: maintainer@example.com

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to AI Assistant Card! 🎉