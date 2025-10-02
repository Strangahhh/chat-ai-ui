# API Documentation

## Component API

### AIAssistantCard

The main chat interface component.

#### Props

```tsx
interface AIAssistantCardProps {
  className?: string;
  onMessageSend?: (message: string, model: string) => Promise<string>;
  onModelChange?: (model: string) => void;
  initialMessages?: Message[];
  disabled?: boolean;
  placeholder?: string;
  models?: ModelOption[];
}
```

#### Props Details

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `className` | `string` | `undefined` | Additional CSS classes |
| `onMessageSend` | `function` | `undefined` | Callback when message is sent |
| `onModelChange` | `function` | `undefined` | Callback when model changes |
| `initialMessages` | `Message[]` | `[]` | Initial chat messages |
| `disabled` | `boolean` | `false` | Disable the entire component |
| `placeholder` | `string` | `"Ask me anything..."` | Input placeholder text |
| `models` | `ModelOption[]` | Default models | Available AI models |

#### Usage Example

```tsx
import { AIAssistantCard } from '@/components/ui/ai-assistant-card';

function ChatPage() {
  const handleMessageSend = async (message: string, model: string) => {
    // Your API call here
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, model })
    });
    
    const data = await response.json();
    return data.response;
  };

  return (
    <AIAssistantCard
      onMessageSend={handleMessageSend}
      onModelChange={(model) => console.log('Model changed:', model)}
      placeholder="How can I help you today?"
    />
  );
}
```

## Type Definitions

### Message

```tsx
interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  model?: string;
}
```

### ModelOption

```tsx
interface ModelOption {
  value: string;
  label: string;
  description?: string;
}
```

### Default Models

```tsx
const defaultModels: ModelOption[] = [
  { value: 'gpt-4', label: 'GPT-4', description: 'Most capable model' },
  { value: 'gpt-3.5', label: 'GPT-3.5', description: 'Fast and efficient' },
  { value: 'gpt-3.5-turbo', label: 'GPT-3.5 Turbo', description: 'Optimized for chat' },
  { value: 'gpt-3.5-turbo-16k', label: 'GPT-3.5 Turbo 16k', description: 'Extended context' },
  { value: 'gpt-4-32k', label: 'GPT-4 32k', description: 'Maximum context length' }
];
```

## Hooks

### useChat

Custom hook for managing chat state.

```tsx
interface UseChatOptions {
  initialMessages?: Message[];
  onMessageSend?: (message: string, model: string) => Promise<string>;
}

interface UseChatReturn {
  messages: Message[];
  isLoading: boolean;
  sendMessage: (content: string) => Promise<void>;
  clearMessages: () => void;
  selectedModel: string;
  setSelectedModel: (model: string) => void;
}

function useChat(options: UseChatOptions): UseChatReturn;
```

#### Usage

```tsx
import { useChat } from '@/hooks/useChat';

function CustomChatComponent() {
  const {
    messages,
    isLoading,
    sendMessage,
    clearMessages,
    selectedModel,
    setSelectedModel
  } = useChat({
    onMessageSend: async (message, model) => {
      // Your API implementation
      return "AI response";
    }
  });

  return (
    <div>
      {/* Your custom UI */}
    </div>
  );
}
```

## Utility Functions

### formatMessageTime

```tsx
function formatMessageTime(timestamp: Date, locale?: string): string;
```

Formats a timestamp for display in the chat interface.

**Parameters:**
- `timestamp`: The date to format
- `locale`: The locale for formatting (default: 'en-US')

**Returns:** Formatted time string (e.g., "2:30 PM")

**Example:**
```tsx
formatMessageTime(new Date(), 'en-US'); // "2:30 PM"
```

### generateMessageId

```tsx
function generateMessageId(): string;
```

Generates a unique ID for messages.

**Returns:** Unique string ID

**Example:**
```tsx
const messageId = generateMessageId(); // "msg_1703001234567_abc123"
```

### validateMessage

```tsx
function validateMessage(content: string): boolean;
```

Validates message content before sending.

**Parameters:**
- `content`: Message content to validate

**Returns:** Boolean indicating if message is valid

**Example:**
```tsx
const isValid = validateMessage("Hello world"); // true
const isEmpty = validateMessage("   "); // false
```

## Events

### onMessageSend

Triggered when a user sends a message.

```tsx
type MessageSendHandler = (message: string, model: string) => Promise<string>;
```

**Parameters:**
- `message`: The user's message content
- `model`: The selected AI model

**Returns:** Promise resolving to AI response

### onModelChange

Triggered when the user changes the AI model.

```tsx
type ModelChangeHandler = (model: string) => void;
```

**Parameters:**
- `model`: The newly selected model value

### onPromptClick

Triggered when a user clicks a prompt badge.

```tsx
type PromptClickHandler = (prompt: string) => void;
```

**Parameters:**
- `prompt`: The prompt text that was clicked

## Styling API

### CSS Custom Properties

The component uses CSS custom properties for theming:

```css
:root {
  /* Primary colors */
  --primary: hsl(222.2 47.4% 11.2%);
  --primary-foreground: hsl(210 40% 98%);
  
  /* Secondary colors */
  --secondary: hsl(210 40% 96%);
  --secondary-foreground: hsl(222.2 47.4% 11.2%);
  
  /* Muted colors */
  --muted: hsl(210 40% 96%);
  --muted-foreground: hsl(215.4 16.3% 46.9%);
  
  /* Border and background */
  --border: hsl(214.3 31.8% 91.4%);
  --background: hsl(0 0% 100%);
  --foreground: hsl(222.2 84% 4.9%);
}
```

### Tailwind Classes

Key classes used by the component:

```css
/* Card container */
.ai-card {
  @apply flex h-full min-h-[600px] w-full max-w-[480px] flex-col gap-6 p-6 shadow-lg border-0 bg-gradient-to-br from-background to-muted/20;
}

/* Message bubbles */
.message-user {
  @apply bg-gradient-to-br from-primary to-primary/90 text-primary-foreground rounded-2xl px-4 py-3;
}

.message-ai {
  @apply bg-gradient-to-br from-muted to-muted/80 text-foreground border border-border/50 rounded-2xl px-4 py-3;
}

/* Input field */
.chat-input {
  @apply bg-muted/30 hover:bg-muted/40 focus:bg-muted/50 border-2 border-border/40 hover:border-border/70 focus:border-primary/70 rounded-2xl;
}
```

## Error Handling

### Error Types

```tsx
interface ChatError {
  type: 'network' | 'validation' | 'api' | 'unknown';
  message: string;
  code?: string;
}
```

### Error Handling Example

```tsx
const handleMessageSend = async (message: string, model: string) => {
  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, model })
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    return data.response;
  } catch (error) {
    console.error('Chat error:', error);
    throw new ChatError({
      type: 'api',
      message: 'Failed to send message. Please try again.',
      code: 'SEND_MESSAGE_FAILED'
    });
  }
};
```

## Accessibility

### ARIA Labels

The component includes proper ARIA labels:

```tsx
<button aria-label="Send message" />
<textarea aria-label="Type your message" />
<div role="log" aria-live="polite" aria-label="Chat messages" />
```

### Keyboard Navigation

- `Tab`: Navigate between interactive elements
- `Enter`: Send message
- `Shift + Enter`: New line in message
- `Escape`: Clear input (when focused)

### Screen Reader Support

- Messages are announced when added
- Loading states are communicated
- Error messages are announced
- Focus management for better navigation

## Performance

### Optimization Features

- **Virtualization**: Large message lists are virtualized
- **Debouncing**: Input changes are debounced
- **Memoization**: Components are memoized where appropriate
- **Lazy Loading**: Non-critical components are lazy loaded

### Bundle Size

- Core component: ~15KB gzipped
- With all dependencies: ~45KB gzipped
- Tree-shakeable exports available

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Migration Guide

### From v0.x to v1.0

```tsx
// Old API (v0.x)
<ChatComponent 
  onSend={handleSend}
  model="gpt-4"
/>

// New API (v1.0)
<AIAssistantCard
  onMessageSend={handleMessageSend}
  onModelChange={handleModelChange}
/>
```

Key changes:
- `onSend` → `onMessageSend`
- `model` prop removed (use `onModelChange` instead)
- New `Message` interface with required `id` and `timestamp`
- Updated styling system with CSS custom properties