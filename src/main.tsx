import { startTransition } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { keepChatWidgetAvatar } from './lib/chatWidgetAvatar'

// The prerendered HTML is already on screen, so the first React render is not urgent.
// Rendering it as a transition lets React split the work into short slices instead of one
// long task that blocks the main thread (and taps and scrolls) while the page boots.
const root = createRoot(document.getElementById("root")!);
startTransition(() => {
  root.render(<App />);
});
keepChatWidgetAvatar();
