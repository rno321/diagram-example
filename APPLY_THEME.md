# 🎨 How to Apply the Pink Glassmorphic Theme

## Quick Start (3 Steps)

### 1. Replace Your Node Components

Copy the code from `glassmorphic-theme-example.tsx` and paste it into:

```
src/components/CustomNode.tsx
```

### 2. Update Edge Colors in DSLs

Change edge colors to match the pink theme:

**In your DSL JSON files:**

```json
"edges": [
    {
        "style": {
            "stroke": "#ec4899",
            "strokeWidth": 3
        }
    }
]
```

### 3. Optional: Add Gradient Background

In `src/app/globals.css`, add:

```css
body {
  background: linear-gradient(135deg, #fef3f9 0%, #f0f9ff 100%);
}
```

---

## 🔍 Where to Find More Themes

### Official React Flow Resources:

1. **React Flow Examples**

   - URL: https://reactflow.dev/examples/styling/base-style
   - Has 10+ styling examples with code

2. **React Flow Showcase**

   - URL: https://reactflow.dev/showcase
   - Real-world implementations you can learn from

3. **Dark Mode Example**

   - URL: https://reactflow.dev/examples/styling/dark-mode
   - Complete dark theme implementation

4. **Tailwind Example**
   - URL: https://reactflow.dev/examples/styling/tailwind
   - Shows how to use Tailwind (what you're already using!)

### Color & Design Tools:

1. **Coolors.co** - https://coolors.co/

   - Generate matching color palettes
   - Export to CSS/Tailwind

2. **Glassmorphism Generator** - https://glassmorphism.com/

   - Visual tool to create glass effects
   - Copy/paste CSS directly

3. **Tailwind Color Generator** - https://uicolors.app/create

   - Create full Tailwind color scales
   - Match your brand colors

4. **Gradient Generator** - https://cssgradient.io/
   - Create background gradients
   - CSS-ready code

### Community Resources:

1. **GitHub Topics**

   - Search: "react-flow custom nodes"
   - Filter by: Most stars
   - URL: https://github.com/topics/react-flow

2. **CodePen**

   - Search: "react flow"
   - See live examples you can fork

3. **Stack Overflow**
   - Tag: [react-flow]
   - Many styling Q&As

---

## 💡 Theme Collections

### Your Local Themes (in THEMES.md):

1. ✅ **Glassmorphic Pink** - Modern, frosted glass
2. ✅ **Dark/Cyberpunk** - Neon on dark
3. ✅ **Ocean Blue** - Professional corporate
4. ✅ **Sunset Orange** - Warm and energetic
5. ✅ **Monochrome** - Minimal black & white

### Where They Are:

- **Theme Library**: `THEMES.md` (complete code)
- **Example File**: `glassmorphic-theme-example.tsx` (ready to use)
- **Current Theme**: `src/components/CustomNode.tsx` (your active theme)

---

## 🎯 Theme Customization Quick Reference

### Change Node Border Color:

```tsx
border - pink - 500; // Pink
border - blue - 500; // Blue
border - purple - 500; // Purple
```

### Change Node Background:

```tsx
bg - pink - 50; // Light pink
bg - slate - 800; // Dark gray
bg - white / 10; // Transparent white (glass effect)
```

### Add Glassmorphism:

```tsx
style={{
    backdropFilter: 'blur(16px)',
    background: 'rgba(255, 255, 255, 0.1)'
}}
```

### Change Handle (Connection Point) Color:

```tsx
style={{ background: '#ec4899' }}  // Pink
style={{ background: '#3b82f6' }}  // Blue
```

---

## 🚀 Advanced: Create Your Own Theme

### Step-by-Step:

1. **Choose a color palette** (use Coolors.co)
2. **Pick 2-3 main colors**:

   - Primary: For flow nodes and borders
   - Secondary: For task nodes
   - Accent: For highlights

3. **Apply to nodes**:

```tsx
export function FlowNode({ data }: NodeProps) {
  return (
    <div className="border-[YOUR-COLOR] bg-[YOUR-BG]">{/* content */}</div>
  );
}
```

4. **Update edges** in DSL:

```json
"style": {
    "stroke": "#YOUR-HEX-COLOR"
}
```

5. **Test and iterate!**

---

## 📖 Example: Applying Ocean Blue Theme

### 1. Edit CustomNode.tsx:

```tsx
export function FlowNode({ data }: NodeProps) {
  return (
    <div className="px-5 py-4 rounded-xl border-2 border-blue-500 bg-blue-50 shadow-lg min-w-[200px]">
      {/* ... rest of code ... */}
    </div>
  );
}
```

### 2. Update DSL edges:

```json
"style": {
    "stroke": "#3b82f6",
    "strokeWidth": 3
}
```

### 3. Done! 🎉

---

## ❓ FAQs

**Q: Can I use custom CSS instead of Tailwind?**
A: Yes! Use the `style` prop with inline styles like in the glassmorphic example.

**Q: How do I change the background pattern?**
A: Edit `<Background />` props in `DSLDiagram.tsx`:

```tsx
<Background
  variant={BackgroundVariant.Dots}
  gap={12}
  size={1}
  color="#your-color"
/>
```

**Q: Can I mix multiple themes?**
A: Yes! Create different node types for different themes and use them in the same diagram.

**Q: Where's the React Flow pink theme from the website?**
A: It's custom! I've recreated it in `glassmorphic-theme-example.tsx`.

---

## 🔗 Quick Links

- **React Flow Docs**: https://reactflow.dev/learn/customization/theming
- **Tailwind Colors**: https://tailwindcss.com/docs/customizing-colors
- **Your Themes**: `THEMES.md`
- **Apply Pink**: `glassmorphic-theme-example.tsx` → `CustomNode.tsx`
