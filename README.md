# 🌍 BioSphere 2 Explorer Dashboard

> **Living Data Intelligence for Earth Science**

A stunning, organic-themed dashboard showcasing the BioSphere 2 Explorer project - an advanced multi-agent AI system for exploring real environmental data from four unique biomes.

## 🎯 Key Highlights

- **🤖 Multi-Agent AI**: 4 specialized agents for Desert, Rainforest, Ocean, and LEO-W biomes
- **🔍 RAG-Powered**: FAISS vector database + Sentence Transformers for intelligent retrieval
- **🎭 3D Visualization**: Real-time environmental simulation using Blender + Three.js
- **🦙 Llama 3.2**: Local language model integration for agent responses
- **🎨 AI Image Generation**: Stable Diffusion XL for environmental visualizations
- **📊 Smart Visualizations**: Auto-generated charts and comparisons with Plotly

## 🚀 Live Demo

**[View Live Dashboard](https://yourusername.github.io/biosphere-dashboard)**

## 📁 Project Structure

```
biosphere-dashboard/
├── biosphere-index.html    # Main dashboard page
├── biosphere-styles.css    # Organic nature-tech styling
├── biosphere-script.js     # Interactive animations
└── README.md              # This file
```

## 🎨 Design Features

### Visual Design
- **Organic Nature-Tech Aesthetic**: Earth tones with bioluminescent accents
- **Living Canvas Background**: Animated organisms creating mycelium-like networks
- **Smooth Animations**: Growing, flowing, pulsing effects
- **Responsive Design**: Beautiful on all devices

### Interactive Elements
- **Biome Cards**: Hover effects with glowing halos
- **Organic Cursor**: Custom cursor with trailing effect
- **Parallax Scrolling**: Depth and immersion
- **Animated Stats**: Number counters and progress bars

### Content Sections
1. **Hero**: Project overview with key metrics
2. **Biomes**: 4 interactive biome cards
3. **Technology**: Complete tech stack breakdown
4. **Features**: 6 major capabilities
5. **Architecture**: System design visualization
6. **Demo**: Call-to-action section

## 🌐 Deploying to GitHub Pages

### Quick Deploy

1. **Create GitHub repository**
   ```bash
   # Create repo named "biosphere-dashboard" on GitHub
   ```

2. **Upload files**
   - Go to your repository
   - Click "Add file" > "Upload files"
   - Upload `biosphere-index.html`, `biosphere-styles.css`, `biosphere-script.js`
   - **Important**: Rename `biosphere-index.html` to `index.html`
   - Commit changes

3. **Enable GitHub Pages**
   - Settings > Pages
   - Source: "main" branch
   - Folder: "/ (root)"
   - Save

Your dashboard will be live at `https://yourusername.github.io/biosphere-dashboard`

### Using Git

```bash
# Clone/initialize repo
git clone https://github.com/yourusername/biosphere-dashboard.git
cd biosphere-dashboard

# Rename the main file
mv biosphere-index.html index.html

# Add files
git add index.html biosphere-styles.css biosphere-script.js README.md

# Commit
git commit -m "Initial commit: BioSphere 2 Explorer dashboard"

# Push
git push origin main

# Enable Pages in Settings
```

## 🛠️ Customization

### Update Your Information

Edit `index.html` (renamed from `biosphere-index.html`):

```html
<!-- Line ~98: Update GitHub link -->
<a href="https://github.com/YOUR-USERNAME/YOUR-REPO">

<!-- Line ~507: Update demo links -->
<a href="https://github.com/YOUR-USERNAME/YOUR-REPO">
```

### Customize Colors

Edit `biosphere-styles.css`:

```css
:root {
    --forest-light: #27ae60;     /* Main green */
    --bio-green: #3ddc84;        /* Accent green */
    --ocean-blue: #2c82c9;       /* Blue accent */
    --desert-orange: #ff6b35;    /* Orange accent */
}
```

### Adjust Stats

Update the hero stats section in `index.html` (lines ~70-90) with your actual project metrics.

## 🎯 Key Technologies Showcased

### AI & Machine Learning
- **Llama 3.2 (3B)**: Local language model
- **FAISS**: Vector similarity search
- **Stable Diffusion XL**: Image generation
- **Sentence Transformers**: Semantic embeddings

### Visualization
- **Three.js**: 3D WebGL rendering
- **Blender**: 3D environment models
- **Plotly**: Interactive charts
- **DRACO**: Mesh compression

### Backend & Data
- **FastAPI**: Async Python API
- **Pandas**: Data processing
- **Streamlit**: Data exploration UI
- **Pydantic**: Data validation

## 📱 Browser Support

- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers

*Canvas animations work best on desktop*

## 🎨 Design Philosophy

**"Living Data"** - The design embodies the concept of data as a living organism. Every element flows, grows, and connects like natural systems:

- **Organic animations**: Particles move like microorganisms
- **Network connections**: Lines form like mycelium networks
- **Earth tones**: Natural color palette
- **Bioluminescent accents**: Highlighting key information

## 📄 License

This dashboard design is open-source. The BioSphere 2 Explorer project and data are subject to their respective licenses.

## 🙏 Acknowledgments

- **Fonts**: Crimson Text, Source Sans 3, IBM Plex Mono (Google Fonts)
- **Inspiration**: Nature, biological networks, Earth science
- **Data**: BioSphere 2 research facility

## 🔗 Links

- 📄 [Project Documentation](#)
- 💻 [Main Application Repository](#)
- 📧 [Contact](mailto:your@email.com)

---

<div align="center">

**Made by Mohammed Sameer**

*Living Data Intelligence for Earth Science* 🌍

</div>
