# React Flow Theme Library

## Where Themes Are Defined

Themes are in `/src/components/CustomNode.tsx` - each node component has its own color scheme using Tailwind CSS.

## Current Theme: Green/Amber (Default)

```tsx
FlowNode:  border-green-500 bg-green-50   🌊
TaskNode:  border-yellow-600 bg-yellow-50 ⚡
EndNode:   border-green-700 bg-green-100  🎉
```

---

## 🌟 Pre-Built Themes You Can Copy

### 1. **Glassmorphic Pink/Magenta** (React Flow Official Style)

Perfect for modern, sleek dashboards:

```tsx
export function FlowNodeGlass({ data }: NodeProps) {
  return (
    <div className="px-5 py-4 rounded-2xl border-2 border-pink-400/40 bg-white/10 shadow-xl min-w-[200px] backdrop-blur-lg">
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-pink-500"
      />
      <div className="flex flex-col items-center">
        <div className="text-2xl mb-2">🌊</div>
        <div className="font-bold text-base text-gray-900">{data.label}</div>
        {data.description && (
          <div className="text-xs text-gray-700 mt-1 text-center">
            {data.description}
          </div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-pink-500"
      />
    </div>
  );
}

export function TaskNodeGlass({ data }: NodeProps) {
  return (
    <div className="px-5 py-4 rounded-2xl border-2 border-purple-400/40 bg-purple-50/30 shadow-xl min-w-[200px] backdrop-blur-lg">
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-purple-500"
      />
      <div className="flex flex-col items-center">
        <div className="text-2xl mb-2">⚡</div>
        <div className="font-bold text-base text-purple-900">{data.label}</div>
        {data.description && (
          <div className="text-xs text-purple-700 mt-1 text-center">
            {data.description}
          </div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-purple-500"
      />
    </div>
  );
}
```

**Edges for Glass Theme:**

```json
{
  "style": {
    "stroke": "#ec4899",
    "strokeWidth": 3
  }
}
```

---

### 2. **Dark Mode / Cyberpunk**

For dark backgrounds with neon accents:

```tsx
export function FlowNodeDark({ data }: NodeProps) {
  return (
    <div className="px-5 py-4 rounded-xl border-2 border-cyan-400 bg-slate-800 shadow-lg shadow-cyan-500/50 min-w-[200px]">
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-cyan-400"
      />
      <div className="flex flex-col items-center">
        <div className="text-2xl mb-2">🌊</div>
        <div className="font-bold text-base text-cyan-400">{data.label}</div>
        {data.description && (
          <div className="text-xs text-cyan-300 mt-1 text-center">
            {data.description}
          </div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-cyan-400"
      />
    </div>
  );
}

export function TaskNodeDark({ data }: NodeProps) {
  return (
    <div className="px-5 py-4 rounded-xl border-2 border-fuchsia-400 bg-slate-800 shadow-lg shadow-fuchsia-500/50 min-w-[200px]">
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-fuchsia-400"
      />
      <div className="flex flex-col items-center">
        <div className="text-2xl mb-2">⚡</div>
        <div className="font-bold text-base text-fuchsia-400">{data.label}</div>
        {data.description && (
          <div className="text-xs text-fuchsia-300 mt-1 text-center">
            {data.description}
          </div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-fuchsia-400"
      />
    </div>
  );
}
```

**Background:** Change to dark in `DSLDiagram.tsx`:

```tsx
<div className="w-full h-full bg-slate-900">
```

---

### 3. **Ocean Blue** (Professional/Corporate)

Clean blue theme for business use:

```tsx
export function FlowNodeBlue({ data }: NodeProps) {
  return (
    <div className="px-5 py-4 rounded-xl border-2 border-blue-500 bg-blue-50 shadow-lg min-w-[200px]">
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-blue-600"
      />
      <div className="flex flex-col items-center">
        <div className="text-2xl mb-2">🌊</div>
        <div className="font-bold text-base text-blue-900">{data.label}</div>
        {data.description && (
          <div className="text-xs text-blue-700 mt-1 text-center">
            {data.description}
          </div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-blue-600"
      />
    </div>
  );
}

export function TaskNodeBlue({ data }: NodeProps) {
  return (
    <div className="px-5 py-4 rounded-xl border-2 border-indigo-500 bg-indigo-50 shadow-lg min-w-[200px]">
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-indigo-600"
      />
      <div className="flex flex-col items-center">
        <div className="text-2xl mb-2">⚡</div>
        <div className="font-bold text-base text-indigo-900">{data.label}</div>
        {data.description && (
          <div className="text-xs text-indigo-700 mt-1 text-center">
            {data.description}
          </div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-indigo-600"
      />
    </div>
  );
}
```

---

### 4. **Sunset Orange/Red**

Warm, energetic theme:

```tsx
export function FlowNodeSunset({ data }: NodeProps) {
  return (
    <div className="px-5 py-4 rounded-xl border-2 border-orange-500 bg-orange-50 shadow-lg min-w-[200px]">
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-orange-600"
      />
      <div className="flex flex-col items-center">
        <div className="text-2xl mb-2">🌊</div>
        <div className="font-bold text-base text-orange-900">{data.label}</div>
        {data.description && (
          <div className="text-xs text-orange-700 mt-1 text-center">
            {data.description}
          </div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-orange-600"
      />
    </div>
  );
}

export function TaskNodeSunset({ data }: NodeProps) {
  return (
    <div className="px-5 py-4 rounded-xl border-2 border-red-500 bg-red-50 shadow-lg min-w-[200px]">
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-red-600"
      />
      <div className="flex flex-col items-center">
        <div className="text-2xl mb-2">⚡</div>
        <div className="font-bold text-base text-red-900">{data.label}</div>
        {data.description && (
          <div className="text-xs text-red-700 mt-1 text-center">
            {data.description}
          </div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-red-600"
      />
    </div>
  );
}
```

---

### 5. **Monochrome/Minimal**

Elegant black and white:

```tsx
export function FlowNodeMono({ data }: NodeProps) {
  return (
    <div className="px-5 py-4 rounded-xl border-2 border-gray-900 bg-white shadow-lg min-w-[200px]">
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-gray-900"
      />
      <div className="flex flex-col items-center">
        <div className="text-2xl mb-2">🌊</div>
        <div className="font-bold text-base text-gray-900">{data.label}</div>
        {data.description && (
          <div className="text-xs text-gray-600 mt-1 text-center">
            {data.description}
          </div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-gray-900"
      />
    </div>
  );
}

export function TaskNodeMono({ data }: NodeProps) {
  return (
    <div className="px-5 py-4 rounded-xl border-2 border-gray-700 bg-gray-50 shadow-lg min-w-[200px]">
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 bg-gray-700"
      />
      <div className="flex flex-col items-center">
        <div className="text-2xl mb-2">⚡</div>
        <div className="font-bold text-base text-gray-900">{data.label}</div>
        {data.description && (
          <div className="text-xs text-gray-600 mt-1 text-center">
            {data.description}
          </div>
        )}
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 bg-gray-700"
      />
    </div>
  );
}
```

---

## 📚 Where to Find More Themes

### Official Resources:

1. **React Flow Examples**: https://reactflow.dev/examples/styling
2. **Tailwind Color Palette**: https://tailwindcss.com/docs/customizing-colors
3. **Glassmorphism Generator**: https://hype4.academy/tools/glassmorphism-generator

### Community Resources:

1. **React Flow Showcase**: https://reactflow.dev/showcase - see real implementations
2. **CodePen React Flow**: Search "react flow" for creative examples
3. **GitHub**: Search "react-flow custom nodes" for theme inspiration

### Tools to Create Custom Themes:

- **Coolors.co**: Generate color palettes
- **UI Colors**: https://uicolors.app/create - Tailwind palette generator
- **Glassmorphism CSS Generator**: https://glassmorphism.com/

---

## 🎯 How to Apply a New Theme

1. **Edit** `/src/components/CustomNode.tsx`
2. **Replace** the node components with your chosen theme
3. **Update** edge colors in your DSL files to match
4. **Optional**: Update background in `/src/app/globals.css`

Example: To use Glassmorphic Pink theme, replace `FlowNode` with `FlowNodeGlass` in CustomNode.tsx.

---

## 🌈 Quick Color Reference

| Theme        | Primary          | Secondary         | Background     |
| ------------ | ---------------- | ----------------- | -------------- |
| Current      | Green (#10b981)  | Yellow (#fbbf24)  | White          |
| Glassmorphic | Pink (#ec4899)   | Purple (#a855f7)  | Light blur     |
| Dark/Cyber   | Cyan (#22d3ee)   | Fuchsia (#e879f9) | Dark (#1e293b) |
| Ocean Blue   | Blue (#3b82f6)   | Indigo (#6366f1)  | Light blue     |
| Sunset       | Orange (#f97316) | Red (#ef4444)     | Light orange   |
| Monochrome   | Black (#111827)  | Gray (#6b7280)    | White          |

---

## 💡 Pro Tips

- **Mix themes**: Use different themes for different workflow types
- **Custom CSS**: Add `globals.css` styles for advanced effects
- **Gradients**: Use Tailwind's gradient classes for modern looks
- **Animations**: Add hover effects with Tailwind transitions
- **Icons**: Change emojis to match your theme aesthetic
