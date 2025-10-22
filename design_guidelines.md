# Xyra AI Design Guidelines

## Design Approach
**Reference-Based Approach**: ChatGPT and Claude conversational interfaces - clean chat bubbles, intuitive messaging flow, centered layout with sidebar navigation.

## Core Design Elements

### A. Color Palette
**Light Mode** (Primary Interface):
- Primary Green: `#10A37F` - AI responses, user message bubbles, accents
- Dark Grey: `#343541` - sidebar background, headers
- White: `#FFFFFF` - main background
- Light Grey: `#F7F7F8` - AI message bubbles
- Dark Text: `#202123` - primary text content
- Medium Grey: `#8E8EA0` - secondary text, borders, dividers

**Contrast Strategy**: Green user messages on white background, light grey AI messages with dark text for optimal readability.

### B. Typography
- **Font Families**: Inter (primary), SF Pro Display (headings/alternate)
- **Hierarchy**: 
  - Chat messages: 15-16px regular
  - Sidebar items: 14px medium
  - Headers: 18-20px semibold
  - Input field: 16px regular

### C. Layout System
**Spacing Primitives**: Tailwind units of `2, 3, 4, 6, 8, 12, 16`
- Message bubbles: `p-4` (16px padding)
- Section spacing: `gap-4` to `gap-6`
- Sidebar padding: `p-3` to `p-4`
- Container margins: `mx-auto max-w-3xl` for chat area

**Layout Structure**:
- Sidebar (240-280px): Fixed left, dark grey background, chat history list
- Main Chat: Centered container, max-width 768px, white background
- Message flow: Vertical stack with consistent spacing

### D. Component Library

**Navigation**:
- Collapsible sidebar with chat history
- New chat button prominently placed
- User profile/logout in sidebar footer
- Mobile: Hamburger menu toggle for sidebar

**Forms**:
- Auth forms: Centered cards, rounded corners, subtle shadows
- Message input: Fixed bottom bar, rounded input field, send button
- Focus states: Green accent border matching primary color

**Chat Interface**:
- Message bubbles: Rounded corners (8-12px radius), distinct colors for user/AI
- User messages: Right-aligned, green background `#10A37F`, white text
- AI messages: Left-aligned, light grey background `#F7F7F8`, dark text
- Typing indicator: Animated dots in AI message style
- Timestamps: Small grey text below messages
- Avatar icons: Circular, 32-40px, with initials or icons

**Data Displays**:
- Chat history list: Hover states, active conversation highlight
- Conversation titles: Truncated with ellipsis, timestamp subtitle
- Empty states: Centered illustrations with helpful text

### E. Responsive Behavior
**Mobile-First Approach**:
- Base: Sidebar overlay/drawer, full-width chat
- Tablet (768px+): Sidebar visible, chat centered
- Desktop (1024px+): Expanded sidebar, wider max-width chat container

**Breakpoints**: Mobile (base), md (768px), lg (1024px), xl (1280px)

## Images
No hero images needed - this is a conversational interface focused on chat functionality. Use simple icon illustrations for empty states and branding elements only.

## Key Interaction Patterns
- Smooth message send animations (fade-in from bottom)
- Typing indicators during AI response generation
- Auto-scroll to newest message
- Sidebar conversations clickable with hover feedback
- Input field auto-focus on page load and after sending

## Accessibility
- High contrast text/background ratios
- Focus indicators on all interactive elements
- Keyboard navigation support (Tab, Enter to send)
- Screen reader labels for icons and actions
- ARIA labels for chat messages and conversation list