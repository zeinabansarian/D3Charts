# 📊 React D3 Line Chart

**Interactive, animated, and responsive line charts for React applications.**  
Supports single & multi-series data with smooth transitions and auto-scaled axes.

---

## ✨ Features

- 🎨 **Single & Multi-Series Support**: Render 1–3 series of data.  
- 🚀 **Animated Lines**: Smooth line drawing using D3 transitions.  
- 📐 **Responsive Axes & Grid**: Automatically scales with your data.  
- ⚙️ **Customizable**: Width, height, margins, and colors.  
- ⚡ **Optimized Performance**: Uses `useMemo` for large datasets.

---

## 🛠 Installation

```bash
npm install
```

---


## 📦 Props

| Prop     | Type   | Description |
|----------|--------|-------------|
| `data`   | array  | `[x, y]` for single-series or `[x, [y1, y2, y3]]` for multi-series |
| `width`  | number | Chart width (default: 900) |
| `height` | number | Chart height (default: 400) |
| `margin` | object | `{ top, right, bottom, left }` (default: `{ top: 20, right: 30, bottom: 30, left: 44 }`) |

---

## 📖 Documentation

### Data Preparation
Ensure `x` is numeric and `y` values are numbers.

### Animation
Lines are animated by default using `stroke-dasharray` and D3 transitions.

### Customization
Colors, line width, and margins can be adjusted easily.

---

## 📝 License

MIT
